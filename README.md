# Juvofy Lib

Juvofy Lib is an open-source toolkit for internal projects. It implements daisyUI as Svelte components and adds two Vite plugins and a set of TypeScript utilities.

## CSS setup

The library depends on Tailwind CSS and daisyUI, so Tailwind has to scan the library for classes and you have to import its base styles.

Add this to your global CSS file (for example, `app.css`):

```css
/* Ensure Tailwind scans the library components */
@source "../../node_modules/@juvofy/lib";

/* Import Juvofy core styles */
@import "@juvofy/lib/app.tw.css";
```

## Features

- Svelte components for daisyUI, typed with TypeScript.
- An SVG plugin that injects icons without duplicating the SVG source.
- Shiki colors code blocks at build time, so they cost nothing at runtime.
- Ready-made controls such as `DatePicker`, `Combobox`, `FileTree`, and `DoubleRangeSlider`.
- Utilities for breakpoints, persisted state, ranges, and typed event listeners.

## Installation

Install the package from [npm](https://www.npmjs.com/package/@juvofy/lib) together with its peer dependencies, daisyUI (5.6 or newer) and Tailwind CSS 4:

```bash
pnpm add @juvofy/lib daisyui tailwindcss
```

To use the latest unreleased code, install from GitHub instead (`pnpm add github:Juvofy/lib`). A Git install has no prebuilt `dist` folder, so pnpm runs the `prepare` script (`svelte-package`) to generate it.

The package ships `.svelte` files, not compiled JavaScript, so your bundler has to resolve them. In Vite, add `.svelte` to `resolve.extensions` in `vite.config.ts`:

```typescript
export default defineConfig({
	resolve: {
		extensions: [".ts", ".js", ".svelte"],
	},
});
```

You can also copy the components into your own code and use this repo as a template.

## Components

The components are grouped by category:

| Category   | Components                                                                                                                                                                                                     |
| ---------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Actions    | `Button`, `Dropdown`, `Dialog`, `Modal`, `ContextMenu`, `SpeedDial`, `Swap`, `ThemeController`                                                                                                                 |
| Controls   | `Checkbox`, `Toggle`, `Radio`, `Select`, `Textarea`, `Field`, `Otp`, `Rating`, `Filter`, `Slider`, `DoubleRangeSlider`, `Combobox`, `Calendar`, `DatePicker`, `FileInput`, `FileUploader`, `Fieldset`, `Label` |
| Display    | `Card`, `Badge`, `Avatar`, `Accordion`, `Collapse`, `Carousel`, `ChatBubble`, `Countdown`, `Diff`, `Kbd`, `List`, `Stat`, `Status`, `Table`, `Timeline`, `FileTree`, …                                         |
| Feedback   | `Alert`, `Loading`, `Progress`, `RadialProgress`, `Skeleton`, `Toast`, `Tooltip`                                                                                                                               |
| Navigation | `Breadcrumbs`, `Dock`, `Link`, `Megamenu`, `Menu`, `Navbar`, `Pagination`, `Steps`, `Tabs`                                                                                                                     |
| Layout     | `Divider`, `Drawer`, `Footer`, `Hero`, `Indicator`, `Join`, `Mask`, `Stack`                                                                                                                                    |
| Mockup     | `MockupBrowser`, `MockupCode`, `MockupPhone`, `MockupWindow`                                                                                                                                                   |
| HTML       | `GenericElement`, `Heading`, `Time`                                                                                                                                                                            |
| AOT        | `Svg` (inlined icons), `Shiki` (build-time code coloring)                                                                                                                                                      |

## Vite plugins

Register the plugins in `vite.config.ts`:

```typescript
import {svelte} from "@sveltejs/vite-plugin-svelte";
import {defineConfig} from "vite";
import {shikiPlugin} from "@juvofy/lib/vite/shikiPlugin";
import {svgPlugin} from "@juvofy/lib/vite/svgPlugin";

export default defineConfig({
	plugins: [
		svelte(),
		svgPlugin("icon"), // Simplifies SVG usage [query parameter is configurable]
		shikiPlugin(), // Ahead-of-time code highlighting [query parameter is ?shiki]
	],
	resolve: {
		extensions: [".ts", ".js", ".svelte"], // Required so Vite resolves the library's .svelte files
	},
});
```

## Linting with oxlint

The project uses [oxlint](https://oxc.rs/docs/guide/usage/linter.html) with the rules in `.oxlintrc.json`. To reuse those rules in your own project, reference the file with `extends`:

```json
{
	"extends": ["./node_modules/@juvofy/lib/.oxlintrc.json"],
	"rules": {
		"no-console": "off"
	}
}
```

## Utilities

The `utils` directory holds helpers for common hobby-project problems. Import each one from `@juvofy/lib/utils/<Name>`.

- `Breakpoint` is a reactive class for Tailwind CSS breakpoints, built on `MediaQuery`. Construct it with `{up}`, `{down}`, `{up, down}`, or `{exact}` and a `BreakpointName` such as `md`, then read `.current` for the live match. Like any `MediaQuery`, it doesn't work during SSR.

    ```typescript
    const isDesktop = new Breakpoint({up: "lg"});
    ```

- `StorageState` (`StorageState.svelte.ts`) wraps `localStorage` or `sessionStorage` in a reactive class. Pass a storage kind, a key, and an initial value; read and write through `.value`, and check `.loaded` to know when it has read the persisted value. It syncs across tabs through the `storage` event and serializes values as JSON. An optional `reviver` goes to `JSON.parse`. Outside the browser (SSR) it does nothing.

    ```typescript
    const settings = new StorageState("local", "settings", {theme: "dark"});
    settings.value = {theme: "light"};
    ```

- `Constructor<T>` is a type alias for `abstract new (...args: SpreadParameters) => T`. Use it to type mixins or factories that accept any class constructor.

- `PropsUnion<A, B>` builds a union of two prop shapes `A` and `B` and marks each side's exclusive keys as optional `undefined`, so exhaustive prop checks and spreads type-check.

- `Range` and the `range()` helper give you an iterable numeric range. `range(end)`, `range(start, end)`, and `range(start, end, step)` return a `Range` you can spread or loop over with `for...of`, for example `[...range(5)]` or `range(0, 10, 2)`.

- `SpreadParameters` is a type alias (`[] | any[]`) that every `Parameters<?>` tuple satisfies. Use it as a generic constraint for functions and constructors that forward arbitrary arguments.

- `assert(condition, thrown?)` is a TypeScript assertion function. It throws `thrown` (or `undefined`) when `condition` is falsy and narrows the type afterward.

- `regex(flags, ...parts)` builds a `RegExp` from `{raw}` parts, inserted as-is, and `{escape}` parts, matched literally. TypeScript checks `flags`.

- `event(eventName, handler?)` returns a Svelte [attachment](https://svelte.dev/docs/svelte/svelte-attachments) that adds a typed DOM event listener to its element and removes it on cleanup. It accepts names from `HTMLElementEventMap`, `SVGElementEventMap`, and `MathMLElementEventMap`, or a custom event name.

    ```svelte
    <button {@attach event("click", () => console.log("clicked"))}>Click</button>
    ```

- `sleep(ms)` returns a `Promise` that resolves after `ms` milliseconds: `await sleep(1000)`.

- `tw(...classes)` returns Tailwind class values unchanged and gives the editor autocompletion for `ClassValue`. `tw.map(object)` types class-name maps. `tw.prefixed(...keys)` finds the dash-delimited prefix the keys share and returns a function that maps an unprefixed variant to the full class name.

## Documentation

The documentation site in `docs/` mirrors the daisyUI docs. A script generates it from the daisyUI docs (a git submodule in `docs/daisyui`), the library's components, and the Storybook stories. Each component page lists the daisyUI classes, the Juvofy prop that produces each class, live Svelte examples, and the original daisyUI examples. Storybook remains the interactive playground, and the docs menu links to it.

```bash
git clone --recurse-submodules https://github.com/Juvofy/lib juvofy-lib
cd juvofy-lib
pnpm i
pnpm docs:dev   # documentation site (http://localhost:5174)
pnpm dev        # Storybook (http://localhost:6006)
pnpm docs:build # docs + Storybook into docs/dist
```

## Contributing

If you find a bug or want to add a component, open a pull request.

License: MIT
