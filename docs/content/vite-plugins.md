# Vite plugins

Juvofy Lib ships two ahead-of-time (AOT) Vite plugins. Both turn an import with a query parameter into a
ready-made Svelte component at build time.

```ts:vite.config.ts
import {shikiPlugin} from "@juvofy/lib/vite/shikiPlugin";
import {svgPlugin} from "@juvofy/lib/vite/svgPlugin";

export default defineConfig({
	plugins: [svelte(), svgPlugin("icon"), shikiPlugin()],
});
```

Add the module declarations to a `.d.ts` file (for example, `src/vite-env.d.ts`) for TypeScript:

```ts:src/vite-env.d.ts
declare module "*?icon" {
	import type {IconComponent} from "@juvofy/lib/components/IconComponent";
	const Icon: IconComponent;
	export default Icon;
}

declare module "*?shiki" {
	import type {Component} from "svelte";
	import type {HTMLAttributes} from "svelte/elements";
	const Code: Component<HTMLAttributes<HTMLDivElement>>;
	export default Code;
}
```

## `svgPlugin(param)` imports SVG icons

Imports an SVG file as a Svelte component. The first instance inlines the SVG source as a `<symbol>`, and every other
instance references it with `<use>`, so a hundred icons don't mean a hundred copies of the path data.

```svelte
<script lang="ts">
	import Home from "@material-symbols/svg-400/rounded/home.svg?icon";
</script>

<Home class="size-6 fill-current" />
```

The query name is configurable (`svgPlugin("svg")` → `?svg`). The library itself uses
[Material Symbols](https://github.com/marella/material-symbols) with `?icon`, so register
`svgPlugin("icon")` when you use the components.

## `shikiPlugin()` renders code blocks

Imports any file as a syntax-colored code block. [Shiki](https://shiki.style) renders it at build time, so the browser
doesn't download a highlighter. The block has a file name header and a copy button.

```svelte
<script lang="ts">
	import Code from "./example.ts?shiki";
	import Light from "./example.ts?shiki&theme=github-light";
</script>

<Code class="bg-neutral text-neutral-content rounded-box" />
```

The plugin picks the language from the file extension. The theme defaults to `github-dark-default`;
you can set it with the `theme` query parameter.

## `createAOTComponentPlugin`

Both plugins use `@juvofy/lib/vite/createAOTComponentPlugin`, which you can use to write your own:
give it a plugin `name`, a query `param`, a template Svelte component (`source`) and a `getVariables` function that computes the
template's `vars` prop at build time.
