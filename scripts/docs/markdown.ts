// Markdown -> HTML (marked) with build-time syntax highlighting (shiki), daisyUI-style callouts and
// link rewriting, shared by the daisyUI page importer and the hand-written Juvofy guides.
import {Marked, Renderer} from "marked";
import {createHighlighter} from "shiki";

export const codeTheme = "github-dark-default";

const langs = ["html", "svelte", "ts", "js", "jsx", "tsx", "css", "bash", "json", "yaml", "diff"];
const langAliases: Record<string, string> = {
	typescript: "ts",
	javascript: "js",
	sh: "bash",
	shell: "bash",
	yml: "yaml",
};

const highlighter = await createHighlighter({themes: [codeTheme], langs});

/** Highlights `code` into a `<pre class="shiki">` string; unknown languages fall back to plain text. */
export function highlight(code: string, lang = "text"): string {
	const [name = ""] = (lang || "text").split(":");
	const resolved = langAliases[name] ?? name;
	return highlighter.codeToHtml(code.replace(/\n+$/, ""), {
		lang: langs.includes(resolved) ? resolved : "text",
		theme: codeTheme,
	});
}

export function slugify(text: string): string {
	return text
		.replace(/<[^>]+>/g, "")
		.replace(/[ ]/g, "-")
		.replace(/[^A-Za-z0-9-]/g, "")
		.toLowerCase()
		.trim();
}

const callouts: Record<string, string> = {
	INFO: "alert-info",
	SUCCESS: "alert-success",
	WARNING: "alert-warning",
	ERROR: "alert-error",
};

export interface MarkdownOptions {
	/** Maps daisyUI-relative links to this site */
	rewriteLink?: (href: string) => string;
}

export interface TocEntry {
	id: string;
	depth: number;
	text: string;
}

export interface RenderedMarkdown {
	html: string;
	toc: TocEntry[];
}

export interface Markdown {
	render(source: string): RenderedMarkdown;
}

export function createMarkdown({rewriteLink = href => href}: MarkdownOptions = {}): Markdown {
	/** Headings (h2/h3) collected while rendering, for the "On this page" table of contents. */
	let toc: TocEntry[] = [];
	let ids = new Set<string>();

	const marked = new Marked({
		gfm: true,
		renderer: {
			code({text, lang}) {
				const [, title] = (lang ?? "").split(":");
				const header = title ? `<div class="code-title">${title}</div>` : "";
				return `<div class="code-block not-prose">${header}${highlight(text, lang)}</div>`;
			},
			link({href, title, tokens}) {
				const target = rewriteLink(href);
				const external = /^https?:\/\//.test(target);
				const attrs = external ? ` target="_blank" rel="noopener"` : "";
				const titleAttr = title ? ` title="${title}"` : "";
				return `<a href="${target}"${titleAttr}${attrs}>${this.parser.parseInline(tokens)}</a>`;
			},
			heading({tokens, depth}) {
				// Plain text drops link syntax, e.g. changelog headings `## [0.0.1] - 2026-12-30`
				const text = this.parser.parseInline(tokens, this.parser.textRenderer);
				let id = slugify(text);
				// Repeated headings (e.g. "Changed" under every release) get GitHub-style suffixes
				for (let n = 1; ids.has(id); n++) {
					id = `${slugify(text)}-${n}`;
				}
				ids.add(id);
				if (depth === 2 || depth === 3) {
					toc.push({id, depth, text: text.replace(/<[^>]+>|`/g, "")});
				}
				return `<h${depth} id="${id}">${this.parser.parseInline(tokens)}</h${depth}>\n`;
			},
			table(token) {
				return `<div class="overflow-x-auto">${Renderer.prototype.table.call(this, token)}</div>`;
			},
		},
	});

	return {
		render(source) {
			toc = [];
			ids = new Set();
			const html = marked
				.parse(source, {async: false})
				// `> :INFO:` blockquotes become daisyUI alerts, like on daisyui.com
				.replace(
					/<blockquote>\s*<p>:([A-Z]+):\s*(?:<\/p>\s*)?([\s\S]*?)<\/blockquote>/g,
					(_, kind: string, body: string) =>
						`<div role="alert" class="alert ${callouts[kind] ?? "alert-info"} alert-soft not-prose my-4 block text-sm">${body.replace(/^<p>|<\/p>\s*$/g, "")}</div>`,
				);
			return {html, toc};
		},
	};
}
