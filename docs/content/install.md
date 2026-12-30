# Install

Juvofy Lib needs Svelte 5, Vite, Tailwind CSS 4, and daisyUI 5.6 or newer. Tailwind CSS and daisyUI are peer
dependencies, so your app installs them and picks their versions.

## 1. Install the package

Install the package and its peer dependencies from [npm](https://www.npmjs.com/package/@juvofy/lib):

```bash
pnpm add @juvofy/lib daisyui tailwindcss
```

To use the latest unreleased code, install from GitHub instead (`pnpm add github:Juvofy/lib`). A Git
install has no prebuilt `dist` folder, so PNPM runs the package's `prepare` script (`svelte-package -i src`)
to generate it.

## 2. Set up Vite

The library ships `.svelte` files, so Vite must resolve the `.svelte` extension. Add the Juvofy plugins
for [icons and syntax-colored code](/docs/vite-plugins/). `Field`, `Toast`, and `FileTree` import icons, so
add `svgPlugin("icon")` even if you don't use icons yourself:

```ts:vite.config.ts
import {svelte} from "@sveltejs/vite-plugin-svelte";
import tailwindcss from "@tailwindcss/vite";
import {defineConfig} from "vite";
import {shikiPlugin} from "@juvofy/lib/vite/shikiPlugin";
import {svgPlugin} from "@juvofy/lib/vite/svgPlugin";

export default defineConfig({
	plugins: [
		tailwindcss(),
		svelte(),
		svgPlugin("icon"), // import Icon from "./icon.svg?icon"
		shikiPlugin(), // import Code from "./file.ts?shiki"
	],
	resolve: {
		extensions: [".ts", ".js", ".svelte"],
	},
});
```

## 3. Set up CSS

In your global CSS file, tell Tailwind to scan the library for class names, then import the library
styles (Tailwind, daisyUI, and the Juvofy utilities):

```css:src/app.css
/* Ensure Tailwind scans the library components */
@source "../node_modules/@juvofy/lib";

/* Tailwind CSS, daisyUI and the Juvofy utilities */
@import "@juvofy/lib/app.tw.css";
```

The default build enables the `light` and `dark` daisyUI themes. To add more, import
`daisyui/themes.css` or configure themes as described in
[daisyUI themes](/daisyui/themes/).

## 4. Wrap your app in `<App>`

`App` provides the context that some components read: the locale (dates, numbers, countdown units), the
global `Dialog`, and the `Toast` queue. See [App, Dialog & Toast](/docs/app/).

```svelte:src/Root.svelte
<script lang="ts">
	import App from "@juvofy/lib/App";
	import Page from "./Page.svelte";
</script>

<App lang="en">
	<Page />
</App>
```

## 5. Use a component

```svelte
<script lang="ts">
	import Button from "@juvofy/lib/components/actions/Button.svelte";
</script>

<Button variant="primary" onclick={() => alert("Hello")}>Hello daisyUI</Button>
```

## Copy the sources instead

You can also copy components from `src/components` into your project, or use the repository as a template.
Point the `@juvofy/lib/*` path alias at the copied `src` folder.
