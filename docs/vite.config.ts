import {copyFileSync} from "node:fs";
import {resolve} from "node:path";
import {svelte, vitePreprocess} from "@sveltejs/vite-plugin-svelte";
import tailwindcss from "@tailwindcss/vite";
import {defineConfig, type Plugin} from "vite";
import {shikiPlugin} from "../src/vite/shikiPlugin";
import {svgPlugin} from "../src/vite/svgPlugin";

const docsDir = import.meta.dirname;
const outDir = resolve(docsDir, "dist");

/** Static hosts serve 404.html for unknown paths - let the SPA router handle them. */
function spaFallback(): Plugin {
	return {
		name: "juvofy-docs-spa-fallback",
		apply: "build",
		closeBundle() {
			copyFileSync(resolve(outDir, "index.html"), resolve(outDir, "404.html"));
		},
	};
}

// Docs site. Run through `pnpm docs:dev` / `pnpm docs:build` (they generate the page data first).
export default defineConfig({
	root: docsDir,
	base: process.env.DOCS_BASE ?? "/",
	plugins: [
		tailwindcss(),
		svelte({configFile: false, preprocess: vitePreprocess({script: true, style: true})}),
		shikiPlugin(),
		svgPlugin("icon"),
		spaFallback(),
	],
	resolve: {
		alias: {
			"@juvofy/lib": resolve(docsDir, "../src"),
		},
		extensions: [".ts", ".js", ".svelte"],
	},
	build: {
		outDir,
		emptyOutDir: true,
		target: "es2024",
		chunkSizeWarningLimit: 1500,
	},
	server: {
		port: 5174,
		fs: {allow: [resolve(docsDir, "..")]},
	},
});
