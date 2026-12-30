// Reads the daisyUI documentation sources from the `docs/daisyui` git submodule
// (packages/docs/src/routes/(routes)/...) and turns them into plain data.
import {existsSync, readFileSync, readdirSync} from "node:fs";
import {join} from "node:path";
import {parse as parseYaml} from "yaml";
import {slugify} from "./markdown.ts";

export interface DaisyPaths {
	docsDir: string;
	componentsDir: string;
	guidesDir: string;
	navigation: string;
	packageJson: string;
}

interface Frontmatter {
	title?: string;
	desc?: string;
	source?: string;
	classnames?: Record<string, unknown>;
}

export interface ProseSection {
	kind: "prose";
	markdown: string;
}

export interface ExampleSection {
	kind: "example";
	title: string;
	id: string;
	desc: string;
	html?: string;
	jsx?: string;
}

export type Section = ProseSection | ExampleSection;

export interface Classname {
	class: string;
	type: string;
	desc: string;
}

export interface ComponentPage {
	slug: string;
	title: string;
	desc: string;
	source: string | null;
	classnames: Classname[];
	sections: Section[];
}

export interface GuidePage {
	slug: string;
	title: string;
	desc: string;
	markdown: string;
}

export interface NavigationItem {
	name: string;
	slug: string;
	badge: string | null;
}

export interface NavigationGroup {
	name: string;
	items: NavigationItem[];
}

interface NavigationYaml {
	sidebar?: {
		components?: {name?: string; items?: {name?: string; href?: string; badge?: string}[]}[];
	};
}

export function daisyPaths(rootDir: string): DaisyPaths {
	const docsDir = join(rootDir, "docs/daisyui/packages/docs/src");
	return {
		docsDir,
		componentsDir: join(docsDir, "routes/(routes)/components"),
		guidesDir: join(docsDir, "routes/(routes)/docs"),
		navigation: join(docsDir, "lib/data/navigation.yaml"),
		packageJson: join(rootDir, "docs/daisyui/packages/daisyui/package.json"),
	};
}

export function assertSubmodule(paths: DaisyPaths): void {
	if (!existsSync(paths.navigation)) {
		throw new Error(
			"daisyUI docs not found. Run `git submodule update --init --depth 1 docs/daisyui` first.",
		);
	}
}

function splitFrontmatter(source: string): {data: Frontmatter; body: string} {
	const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/.exec(source);
	if (!match) {
		return {data: {}, body: source};
	}
	const data: Frontmatter | null = parseYaml(match[1] ?? "");
	return {data: data ?? {}, body: source.slice(match[0].length)};
}

/** Svelte/mdsvex-only constructs that make no sense outside of the daisyUI SvelteKit app. */
function stripSvelte(body: string, themeCount = 35) {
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

const stripPrefix = (code: string) => code.replaceAll("$$", "");

/**
 * Splits a component page body into prose chunks and `### ~Title` examples. The live preview of an
 * example is taken from its ```html block (the markup above it is Svelte-specific).
 */
function parseSections(body: string): Section[] {
	const sections: Section[] = [];
	const lines = stripSvelte(body).split(/\r?\n/);
	let prose: string[] = [];
	let example: {title: string; id: string; desc: string[]; html?: string; jsx?: string} | null = null;
	let fence: {info: string; lang: string | undefined; lines: string[]} | null = null;
	const seen = new Map<string, number>();
	const uniqueId = (title: string) => {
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
			const info = fenceStart[1] ?? "";
			fence = {info, lang: info.split(":")[0], lines: []};
			continue;
		}
		const exampleHeading = /^###\s+~(.+)$/.exec(line);
		if (exampleHeading) {
			flushExample();
			flushProse();
			const title = (exampleHeading[1] ?? "").trim();
			example = {title, id: uniqueId(title), desc: []};
			continue;
		}
		if (example) {
			const desc = /^####\s+(.+)$/.exec(line);
			if (desc) {
				example.desc.push(desc[1] ?? "");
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

function parseClassnames(classnames: Record<string, unknown> = {}): Classname[] {
	return Object.entries(classnames).flatMap(([type, items]) =>
		(Array.isArray(items) ? items : []).map(item => ({class: item.class, type, desc: item.desc ?? ""})),
	);
}

export function readComponentPages(paths: DaisyPaths): ComponentPage[] {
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

export function readGuidePage(paths: DaisyPaths, slug: string): GuidePage | null {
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
export function readComponentNavigation(paths: DaisyPaths): NavigationGroup[] {
	const navigation: NavigationYaml = parseYaml(readFileSync(paths.navigation, "utf8"));
	const groups: NavigationGroup[] = [];
	for (const section of navigation.sidebar?.components ?? []) {
		if (section.name !== "Components") {
			continue;
		}
		let group: NavigationGroup | null = null;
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

export function readDaisyVersion(paths: DaisyPaths): string {
	return JSON.parse(readFileSync(paths.packageJson, "utf8")).version;
}
