// Minimal history-API router. Routes and links are written root-relative ("/components/button/")
// and prefixed with Vite's BASE_URL, so the site works from any sub-path.

const base = import.meta.env.BASE_URL.replace(/\/$/, "");

export const router = $state({path: currentPath(), hash: location.hash});

function currentPath() {
	const path = location.pathname.startsWith(base)
		? location.pathname.slice(base.length)
		: location.pathname;
	return path.endsWith("/") ? path || "/" : `${path}/`;
}

/** Root-relative app path -> real URL (with the deployment base). */
export function href(path: string) {
	return path.startsWith("/") ? `${base}${path}` : path;
}

export function navigate(path: string, {replace = false} = {}) {
	const url = href(path);
	if (replace) {
		history.replaceState(null, "", url);
	} else {
		history.pushState(null, "", url);
	}
	sync();
	if (!location.hash) {
		window.scrollTo({top: 0});
	}
}

function sync() {
	router.path = currentPath();
	router.hash = location.hash;
}

addEventListener("popstate", sync);

// Intercept clicks on internal links anywhere (including generated HTML).
document.addEventListener("click", event => {
	if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey) {
		return;
	}
	const anchor = (event.target as Element | null)?.closest?.("a");
	const raw = anchor?.getAttribute("href");
	if (!anchor || !raw || anchor.target || !raw.startsWith(base || "/") || raw.startsWith("//")) {
		return;
	}
	const url = new URL(anchor.href);
	if (url.origin !== location.origin) {
		return;
	}
	event.preventDefault();
	const path = url.pathname.slice(base.length) + url.hash;
	if (url.pathname === location.pathname && url.hash) {
		history.pushState(null, "", url);
		document.getElementById(decodeURIComponent(url.hash.slice(1)))?.scrollIntoView();
		sync();
		return;
	}
	navigate(path);
});

/** Svelte attachment for {@html} containers: prefixes root-relative links with the deployment base. */
export function fixLinks(node: HTMLElement) {
	if (!base) {
		return;
	}
	for (const anchor of node.querySelectorAll<HTMLAnchorElement>('a[href^="/"]:not([href^="//"])')) {
		const value = anchor.getAttribute("href")!;
		if (!value.startsWith(`${base}/`)) {
			anchor.setAttribute("href", href(value));
		}
	}
}

export const storybookUrl: string =
	import.meta.env.VITE_STORYBOOK_URL ??
	(import.meta.env.DEV ? "http://localhost:6006/" : `${import.meta.env.BASE_URL}storybook/`);

export function storybook(path?: string | null) {
	return path ? `${storybookUrl}?path=${path}` : storybookUrl;
}
