// Reads the daisyUI documentation sources from the `docs/daisyui` git submodule
// (packages/docs/src/routes/(routes)/...) and turns them into plain data.
import {existsSync, readFileSync, readdirSync} from "node:fs";
import {join} from "node:path";
import {parse as parseYaml} from "yaml";
import {slugify} from "./markdown.mjs";

export function daisyPaths(rootDir) {
	const docsDir = join(rootDir, "docs/daisyui/packages/docs/src");
	return {
		docsDir,
		componentsDir: join(docsDir, "routes/(routes)/components"),
		guidesDir: join(docsDir, "routes/(routes)/docs"),
		navigation: join(docsDir, "lib/data/navigation.yaml"),
		packageJson: join(rootDir, "docs/daisyui/packages/daisyui/package.json"),
	};
}

export function assertSubmodule(paths) {
	if (!existsSync(paths.navigation)) {
		throw new Error(
			"daisyUI docs not found. Run `git submodule update --init --depth 1 docs/daisyui` first.",
		);
	}
}

function splitFrontmatter(source) {
	const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/.exec(source);
	if (!match) {
		return {data: {}, body: source};
	}
	return {data: parseYaml(match[1]) ?? {}, body: source.slice(match[0].length)};
}

/** Svelte/mdsvex-only constructs that make no sense outside of the daisyUI SvelteKit app. */
function stripSvelte(body, themeCount = 35) {
	return body
		.replace(/<script[\s\S]*?<\/script>/g, "")
		.replace(/<style[\s\S]*?<\/style>/g, "")
		.replace(/\{data\.themes\.length\}/g, String(themeCount))
		.replace(/<svelte:head>[\s\S]*?<\/svelte:head>/g, "")
		.replace(/<Translate\s+text=(["'])([\s\S]*?)\1\s*\/>/g, "$2")
		.replace(/<Translate\s+text=\{`([\s\S]*?)`\}\s*\/>/g, "$1")
		.replace(/<([A-Z][A-Za-z]*)\b[^>]*\/>/g, "")
		.replace(/<([A-Z][A-Za-z]*)\b[^>]*>[\s\S]*?<\/\1>/g, "");
}

const stripPrefix = code => code.replaceAll("$$", "");

/**
 * Splits a component page body into prose chunks and `### ~Title` examples. The live preview of an
 * example is taken from its ```html block (the markup above it is Svelte-specific).
 */
function parseSections(body) {
	const sections = [];
	const lines = stripSvelte(body).split(/\r?\n/);
	let prose = [];
	let example = null;
	let fence = null;
	const seen = new Map();
	const uniqueId = title => {
		const id = slugify(title);
		const count = seen.get(id) ?? 0;
		seen.set(id, count + 1);
		return count ? `${id}-${count + 1}` : id;
	};

	const flushProse = () => {
		const text = prose.join("\n").trim();
		if (text) {
			sections.push({kind: "prose", markdown: text});
		}
		prose = [];
	};
	const flushExample = () => {
		if (example) {
			sections.push({kind: "example", ...example, desc: example.desc.join(" ").trim()});
		}
		example = null;
	};

	for (const line of lines) {
		if (fence) {
			if (/^```\s*$/.test(line)) {
				if (example && fence.lang === "html" && example.html === undefined) {
					example.html = stripPrefix(fence.lines.join("\n"));
				} else if (example && fence.lang === "jsx" && example.jsx === undefined) {
					example.jsx = stripPrefix(fence.lines.join("\n"));
				} else if (!example) {
					prose.push(`\`\`\`${fence.info}`, ...fence.lines, "```");
				}
				fence = null;
			} else {
				fence.lines.push(line);
			}
			continue;
		}
		const fenceStart = /^```(\S*)/.exec(line);
		if (fenceStart) {
			const info = fenceStart[1];
			fence = {info, lang: info.split(":")[0], lines: []};
			continue;
		}
		const exampleHeading = /^###\s+~(.+)$/.exec(line);
		if (exampleHeading) {
			flushExample();
			flushProse();
			const title = exampleHeading[1].trim();
			example = {title, id: uniqueId(title), desc: []};
			continue;
		}
		if (example) {
			const desc = /^####\s+(.+)$/.exec(line);
			if (desc) {
				example.desc.push(desc[1]);
			} else if (/^#{1,3}\s/.test(line)) {
				flushExample();
				prose.push(line);
			}
			continue;
		}
		prose.push(line);
	}
	flushExample();
	flushProse();
	return sections.filter(s => s.kind === "prose" || s.html !== undefined || s.jsx !== undefined);
}

function parseClassnames(classnames = {}) {
	return Object.entries(classnames).flatMap(([type, items]) =>
		(Array.isArray(items) ? items : []).map(item => ({class: item.class, type, desc: item.desc ?? ""})),
	);
}

export function readComponentPages(paths) {
	return readdirSync(paths.componentsDir, {withFileTypes: true})
		.filter(
			entry => entry.isDirectory() && existsSync(join(paths.componentsDir, entry.name, "+page.md")),
		)
		.map(entry => {
			const source = readFileSync(join(paths.componentsDir, entry.name, "+page.md"), "utf8");
			const {data, body} = splitFrontmatter(source);
			return {
				slug: entry.name,
				title: data.title ?? entry.name,
				desc: data.desc ?? "",
				source: data.source ?? null,
				classnames: parseClassnames(data.classnames),
				sections: parseSections(body),
			};
		});
}

export function readGuidePage(paths, slug) {
	const file = join(paths.guidesDir, slug, "+page.md");
	if (!existsSync(file)) {
		return null;
	}
	const {data, body} = splitFrontmatter(readFileSync(file, "utf8"));
	const themesDir = join(paths.packageJson, "../src/themes");
	const themeCount = existsSync(themesDir)
		? readdirSync(themesDir).filter(f => f.endsWith(".css")).length
		: 35;
	return {
		slug,
		title: data.title ?? slug,
		desc: data.desc ?? "",
		markdown: stripSvelte(body, themeCount),
	};
}

/** The component groups of the daisyUI sidebar: `[{name, items: [{name, slug, badge}]}]`. */
export function readComponentNavigation(paths) {
	const navigation = parseYaml(readFileSync(paths.navigation, "utf8"));
	const groups = [];
	for (const section of navigation.sidebar?.components ?? []) {
		if (section.name !== "Components") {
			continue;
		}
		let group = null;
		for (const item of section.items ?? []) {
			if (!item.name) {
				continue;
			}
			if (!item.href) {
				group = {name: item.name, items: []};
				groups.push(group);
				continue;
			}
			const slug = /\/components\/([^/]+)\/?$/.exec(item.href)?.[1];
			if (slug && group) {
				group.items.push({name: item.name, slug, badge: item.badge ?? null});
			}
		}
	}
	return groups;
}

export function readDaisyVersion(paths) {
	return JSON.parse(readFileSync(paths.packageJson, "utf8")).version;
}
