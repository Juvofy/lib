// Generates the data of the documentation site (docs/) from
//   1. the daisyUI docs in the `docs/daisyui` git submodule (component pages, classes, examples),
//   2. Juvofy Lib's components (props, class -> prop mapping) and Storybook stories (live examples),
//   3. the hand-written guides in docs/content/*.md.
// Output goes to docs/src/generated (git-ignored). Run automatically by `pnpm docs:dev` / `docs:build`.
import {existsSync, mkdirSync, readFileSync, rmSync, writeFileSync} from "node:fs";
import {dirname, join} from "node:path";
import {fileURLToPath} from "node:url";
import {
	componentPages,
	daisyGuides,
	extraComponentPages,
	extraDescriptions,
	guides,
} from "../docs/juvofy.config.mjs";
import {
	assertSubmodule,
	daisyPaths,
	readComponentNavigation,
	readComponentPages,
	readDaisyVersion,
	readGuidePage,
} from "./docs/daisyui.ts";
import type {GuidePage} from "./docs/daisyui.ts";
import {readComponents, readStories} from "./docs/juvofy.ts";
import type {JuvofyComponent, StoryFile} from "./docs/juvofy.ts";
import {createMarkdown, highlight} from "./docs/markdown.ts";

const rootDir = dirname(dirname(fileURLToPath(import.meta.url)));
const outDir = join(rootDir, "docs/src/generated");
const paths = daisyPaths(rootDir);
assertSubmodule(paths);

const kebab = (text: string) => text.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();

function rewriteLink(href: string) {
	if (/^(https?:|mailto:|#)/.test(href)) {
		return href;
	}
	const guide = /^\/docs\/([^/#]+)\/?(#.*)?$/.exec(href);
	if (guide) {
		return daisyGuides.includes(guide[1] ?? "")
			? `/daisyui/${guide[1]}/${guide[2] ?? ""}`
			: `https://daisyui.com${href}`;
	}
	return href.startsWith("/components/") ? href : `https://daisyui.com${href}`;
}
const markdown = createMarkdown({rewriteLink});

// --- Juvofy sources -------------------------------------------------------------------------------
const daisyPages = readComponentPages(paths);
const daisySlugs = new Set(daisyPages.map(p => p.slug));
const pages: Record<string, string | null> = componentPages;
const extraPagesOf: Record<string, string | string[]> = extraComponentPages;
const descriptions: Record<string, string> = extraDescriptions;

interface PagedComponent extends JuvofyComponent {
	page: string | null;
	extraPages: string[];
}

interface SearchEntry {
	title: string;
	href: string;
	group: string;
	keywords: string;
}

const components: PagedComponent[] = readComponents(rootDir).map(c => ({
	...c,
	page: null,
	extraPages: [],
}));
const stories = readStories(rootDir);

/** The story file showcasing a component: titled after it, or else the first one importing it. */
const storyFileOf = (name: string) =>
	stories.find(s => s.title.split("/").at(-1) === name) ??
	stories.find(s => s.imports.some(i => i.name === name));

function pageOf(component: JuvofyComponent): string | null {
	if (component.name in pages) {
		return pages[component.name] ?? null;
	}
	if (daisySlugs.has(kebab(component.name))) {
		return kebab(component.name);
	}
	const primary = storyFileOf(component.name)?.title.split("/").at(-1);
	const owner = primary && primary !== component.name && components.find(c => c.name === primary);
	return owner ? pageOf(owner) : null;
}

const onPage = (component: PagedComponent, slug: string) =>
	component.page === slug || component.extraPages.includes(slug);

for (const component of components) {
	component.page = pageOf(component);
	component.extraPages = ([] as string[]).concat(extraPagesOf[component.name] ?? []);
}

function juvofySection(pageComponents: JuvofyComponent[]) {
	const files = [
		...new Set(
			pageComponents.map(c => storyFileOf(c.name)).filter((f): f is StoryFile => f !== undefined),
		),
	].filter(file => pageComponents.some(c => file.title.split("/").at(-1) === c.name));
	return {
		components: pageComponents.map(c => ({
			name: c.name,
			category: c.category,
			importPath: c.importPath,
			path: c.path,
			importHtml: highlight(`import ${c.name} from "${c.importPath}";`, "ts"),
			apiHtml: c.api ? highlight(c.api, "ts") : null,
			storybookPath: storyFileOf(c.name) ? `/docs/${storyFileOf(c.name)?.storybookId}--docs` : null,
		})),
		examples: files.flatMap(file =>
			file.stories.map(story => ({
				id: `juvofy-${file.storybookId}-${story.id}`,
				title: story.name,
				group: file.title.split("/").at(-1),
				module: `${file.file.replace(".stories.svelte", "")}/${story.id}`,
				storybookPath: story.storybookPath,
				code: story.code,
				codeHtml: highlight(story.code, "svelte"),
			})),
		),
	};
}

/** Annotates each daisyUI class with the Juvofy prop (or component) producing it. */
function juvofyForClass(cls: string, type: string, pageComponents: JuvofyComponent[]) {
	for (const c of pageComponents) {
		const hit = c.mapping[cls];
		if (hit) {
			return hit.value === true
				? `<${c.name} ${hit.prop}>`
				: `<${c.name} ${hit.prop}="${hit.value}">`;
		}
	}
	const literal = new RegExp(`["'\\s]${cls.replace(/[-]/g, "\\-")}["'\\s]`);
	const owner = pageComponents.find(c => literal.test(c.source));
	if (owner) {
		return type === "component" ? `<${owner.name}>` : `inside <${owner.name}>`;
	}
	return null;
}

// --- Output ---------------------------------------------------------------------------------------
rmSync(outDir, {recursive: true, force: true});
const write = (file: string, data: unknown) => {
	const target = join(outDir, file);
	mkdirSync(dirname(target), {recursive: true});
	writeFileSync(target, typeof data === "string" ? data : JSON.stringify(data));
};

const search: SearchEntry[] = [];

for (const page of daisyPages) {
	const pageComponents = components.filter(c => onPage(c, page.slug));
	const sections = page.sections.map(section =>
		section.kind === "prose"
			? {kind: "prose", ...markdown.render(section.markdown)}
			: {
					kind: "example",
					id: section.id,
					title: section.title,
					desc: section.desc ? markdown.render(section.desc).html : "",
					html: section.html ?? null,
					htmlCode: section.html ? highlight(section.html, "html") : null,
					jsxCode: section.jsx ? highlight(section.jsx, "jsx") : null,
				},
	);
	write(`pages/components/${page.slug}.json`, {
		kind: "component",
		slug: page.slug,
		title: page.title,
		desc: markdown.render(page.desc).html.replace(/^<p>|<\/p>\s*$/g, ""),
		source: page.source,
		daisyUrl: `https://daisyui.com/components/${page.slug}/`,
		classnames: page.classnames.map(c => ({
			...c,
			juvofy: juvofyForClass(c.class, c.type, pageComponents),
		})),
		juvofy: juvofySection(pageComponents),
		sections,
	});
	search.push({
		title: page.title,
		href: `/components/${page.slug}/`,
		group: "Components",
		keywords: [...pageComponents.map(c => c.name), ...page.classnames.map(c => c.class)].join(" "),
	});
}

const extraPages: {name: string; slug: string}[] = [];
for (const component of components.filter(c => c.page === null)) {
	const owner = storyFileOf(component.name)?.title.split("/").at(-1);
	if (owner && owner !== component.name && components.some(c => c.name === owner && c.page === null)) {
		continue; // documented on its owner's page (e.g. ContextMenuOption -> ContextMenu)
	}
	const members = [
		component,
		...components.filter(
			c =>
				c.page === null &&
				c !== component &&
				storyFileOf(c.name)?.title.split("/").at(-1) === component.name,
		),
	];
	const slug = kebab(component.name);
	extraPages.push({name: component.name, slug});
	write(`pages/juvofy/${slug}.json`, {
		kind: "component",
		slug,
		title: component.name,
		desc: markdown.render(descriptions[component.name] ?? "").html.replace(/^<p>|<\/p>\s*$/g, ""),
		source: null,
		daisyUrl: null,
		classnames: [],
		juvofy: juvofySection(members),
		sections: [],
	});
	search.push({
		title: component.name,
		href: `/juvofy/${slug}/`,
		group: "Juvofy extras",
		keywords: members.map(m => m.name).join(" "),
	});
}

for (const guide of guides) {
	const file = join(rootDir, guide.file ?? `docs/content/${guide.slug}.md`);
	const source = existsSync(file) ? readFileSync(file, "utf8") : `# ${guide.title}\n`;
	const {html, toc} = markdown.render(source.replace(/^# .*\n/, ""));
	write(`pages/docs/${guide.slug}.json`, {
		kind: "guide",
		slug: guide.slug,
		title: guide.title,
		html,
		toc,
	});
	search.push({title: guide.title, href: `/docs/${guide.slug}/`, group: "Docs", keywords: ""});
}

const importedGuides = daisyGuides
	.map(slug => readGuidePage(paths, slug))
	.filter((g): g is GuidePage => g !== null);
for (const guide of importedGuides) {
	const {html, toc} = markdown.render(guide.markdown);
	write(`pages/daisyui/${guide.slug}.json`, {
		kind: "guide",
		slug: guide.slug,
		title: guide.title,
		desc: guide.desc,
		daisyUrl: `https://daisyui.com/docs/${guide.slug}/`,
		html,
		toc,
	});
	search.push({title: guide.title, href: `/daisyui/${guide.slug}/`, group: "daisyUI", keywords: ""});
}

// Live examples: one standalone Svelte component per story
for (const file of stories) {
	for (const story of file.stories) {
		write(`examples/${file.file.replace(".stories.svelte", "")}/${story.id}.svelte`, story.component);
	}
}

const componentGroups = readComponentNavigation(paths).map(group => ({
	name: group.name,
	items: group.items.map(item => ({
		name: item.name,
		href: `/components/${item.slug}/`,
		badge: item.badge,
		juvofy: components.filter(c => onPage(c, item.slug)).map(c => c.name),
	})),
}));

write("site.json", {
	daisyVersion: readDaisyVersion(paths),
	version: JSON.parse(readFileSync(join(rootDir, "package.json"), "utf8")).version,
	nav: [
		{name: "Docs", items: guides.map(g => ({name: g.title, href: `/docs/${g.slug}/`}))},
		...componentGroups,
		{
			name: "Juvofy extras",
			items: extraPages.map(p => ({name: p.name, href: `/juvofy/${p.slug}/`, juvofy: [p.name]})),
		},
		{
			name: "daisyUI reference",
			items: importedGuides.map(g => ({name: g.title, href: `/daisyui/${g.slug}/`})),
		},
	],
	search,
});

const exampleCount = stories.reduce((sum, file) => sum + file.stories.length, 0);
const unmapped = components.filter(c => c.page === null).map(c => c.name);
// oxlint-disable-next-line no-console
console.log(
	`docs: ${daisyPages.length} component pages, ${extraPages.length} extras, ${guides.length + importedGuides.length} guides, ${exampleCount} live examples (Juvofy-only: ${unmapped.join(", ")})`,
);
