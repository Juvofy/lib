// Types and lazy loaders of the data produced by scripts/generate-docs.mjs.
import type {Component} from "svelte";
import site from "../generated/site.json";

export interface NavItem {
	name: string;
	href: string;
	badge?: string | null;
	juvofy?: string[];
}

export interface NavGroup {
	name: string;
	items: NavItem[];
}

export interface SearchEntry {
	title: string;
	href: string;
	group: string;
	keywords: string;
}

export interface Site {
	daisyVersion: string;
	version: string;
	nav: NavGroup[];
	search: SearchEntry[];
}

export interface TocEntry {
	id: string;
	depth: number;
	text: string;
}

export interface ClassName {
	class: string;
	type: string;
	desc: string;
	juvofy: string | null;
}

export interface JuvofyComponent {
	name: string;
	category: string;
	importPath: string;
	path: string;
	importHtml: string;
	apiHtml: string | null;
	storybookPath: string | null;
}

export interface JuvofyExample {
	id: string;
	title: string;
	group: string;
	module: string;
	storybookPath: string;
	code: string;
	codeHtml: string;
}

export type Section =
	| {kind: "prose"; html: string; toc: TocEntry[]}
	| {
			kind: "example";
			id: string;
			title: string;
			desc: string;
			html: string | null;
			htmlCode: string | null;
			jsxCode: string | null;
	  };

export interface ComponentPage {
	kind: "component";
	slug: string;
	title: string;
	desc: string;
	source: string | null;
	daisyUrl: string | null;
	classnames: ClassName[];
	juvofy: {components: JuvofyComponent[]; examples: JuvofyExample[]};
	sections: Section[];
}

export interface GuidePage {
	kind: "guide";
	slug: string;
	title: string;
	desc?: string;
	daisyUrl?: string;
	html: string;
	toc: TocEntry[];
}

export type Page = ComponentPage | GuidePage;

export const siteData = site as Site;

const pages = import.meta.glob<Page>("../generated/pages/**/*.json", {import: "default"});
const examples = import.meta.glob<Component>("../generated/examples/**/*.svelte", {import: "default"});

/** "/components/button/" -> page data, or `null` when there is no such page. */
export function loadPage(path: string): Promise<Page> | null {
	const match = /^\/(components|juvofy|docs|daisyui)\/([^/]+)\/$/.exec(path);
	const loader = match && pages[`../generated/pages/${match[1]}/${match[2]}.json`];
	return loader ? loader() : null;
}

export function loadExample(module: string): Promise<Component> | null {
	return examples[`../generated/examples/${module}.svelte`]?.() ?? null;
}

export const juvofyComponentCount = new Set(
	siteData.nav.flatMap(group => group.items.flatMap(item => item.juvofy ?? [])),
).size;
