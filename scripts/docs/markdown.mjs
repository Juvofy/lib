// Markdown -> HTML (marked) with build-time syntax highlighting (shiki), daisyUI-style callouts and
// link rewriting, shared by the daisyUI page importer and the hand-written Juvofy guides.
import {Marked, Renderer} from "marked";
import {createHighlighter} from "shiki";

export const CODE_THEME = "github-dark-default";

const LANGS = ["html", "svelte", "ts", "js", "jsx", "tsx", "css", "bash", "json", "yaml", "diff"];
const LANG_ALIASES = {typescript: "ts", javascript: "js", sh: "bash", shell: "bash", yml: "yaml"};

const highlighter = await createHighlighter({themes: [CODE_THEME], langs: LANGS});

/** Highlights `code` into a `<pre class="shiki">` string; unknown languages fall back to plain text. */
export function highlight(code, lang = "text") {
	const [name] = (lang || "text").split(":");
	const resolved = LANG_ALIASES[name] ?? name;
	return highlighter.codeToHtml(code.replace(/\n+$/, ""), {
		lang: LANGS.includes(resolved) ? resolved : "text",
		theme: CODE_THEME,
	});
}

export function slugify(text) {
	return text
		.replace(/<[^>]+>/g, "")
		.replace(/[ ]/g, "-")
		.replace(/[^A-Za-z0-9-]/g, "")
		.toLowerCase()
		.trim();
}

const CALLOUTS = {
	INFO: "alert-info",
	SUCCESS: "alert-success",
	WARNING: "alert-warning",
	ERROR: "alert-error",
};

/**
 * @param {object} options
 * @param {(href: string) => string} [options.rewriteLink] maps daisyUI-relative links to this site
 */
export function createMarkdown({rewriteLink = href => href} = {}) {
	/** Headings (h2/h3) collected while rendering, for the "On this page" table of contents. */
	let toc = [];
	let ids = new Set();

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
				.parse(source)
				// `> :INFO:` blockquotes become daisyUI alerts, like on daisyui.com
				.replace(
					/<blockquote>\s*<p>:([A-Z]+):\s*(?:<\/p>\s*)?([\s\S]*?)<\/blockquote>/g,
					(_, kind, body) =>
						`<div role="alert" class="alert ${CALLOUTS[kind] ?? "alert-info"} alert-soft not-prose my-4 block text-sm">${body.replace(/^<p>|<\/p>\s*$/g, "")}</div>`,
				);
			return {html, toc};
		},
	};
}
