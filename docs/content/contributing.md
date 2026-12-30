# Contributing & docs

Juvofy Lib is open source under the MIT license. File bug reports and pull requests at
[github.com/Juvofy/lib](https://github.com/Juvofy/lib).

## Development

```bash
git clone --recurse-submodules https://github.com/Juvofy/lib juvofy-lib
cd juvofy-lib
pnpm i
pnpm dev        # Storybook on http://localhost:6006
pnpm docs:dev   # this documentation site on http://localhost:5174
pnpm check      # svelte-check, tsc, oxlint, oxfmt
```

If you cloned without `--recurse-submodules`, fetch the daisyUI docs with
`git submodule update --init --depth 1 docs/daisyui`.

## How this site is generated

The site lives in `docs/` and uses Vite and Svelte. `scripts/generate-docs.ts` builds its content from four sources.
`pnpm docs:generate` runs the script, and `docs:dev` and `docs:build` run it for you.

| Source                                                                                     | Used for                                                                                                                                               |
| ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `docs/daisyui`, a git submodule of [saadeghi/daisyui](https://github.com/saadeghi/daisyui) | Component pages: title, description, class names, examples, prose; sidebar groups; the _daisyUI reference_ guides                                      |
| `src/components/**/*.svelte`                                                               | Import paths, _Props & API_ (exported types and methods), and the class → prop mapping read from `tw.prefixed(…)`, `tw.map({…})` and `prop && "class"` |
| `src/stories/*.stories.svelte`                                                             | _Svelte examples_: every story becomes a live example component and a code sample                                                                      |
| `docs/content/*.md`                                                                        | These guides                                                                                                                                           |

Git ignores the output in `docs/src/generated`. `docs/juvofy.config.mjs` maps components to daisyUI pages and lists
the guides.

### Utility docs

Storybook has the API docs for `src/utils/*.ts` under Utils. `scripts/generate-utils-docs.ts` writes them to
`src/stories/utils` from each export's signature and JSDoc. `pnpm docs:utils` runs the script, and `dev`, `build`
and `docs:build` run it for you. When you add a utility, give it a JSDoc comment and list it in the
[Utilities](/docs/utilities/) guide.

### Updating daisyUI

```bash
pnpm docs:update-daisyui   # pulls the latest daisyUI docs and regenerates
pnpm update daisyui        # keep the CSS package in sync with the docs
```

## Adding a component

1. Create `src/components/<category>/<Name>.svelte`. Declare modifier classes with `tw.prefixed(...)` and
   apply them as `map(prop)`, booleans as `prop && "class"`. The docs generator reads these patterns to
   fill the _Juvofy Lib_ column of the class table.
2. Add `src/stories/<Name>.stories.svelte` with a few `asChild` stories and an `Interactive` story.
3. If the name doesn't match the daisyUI page (`RadialProgress` → `radial-progress` works automatically),
   add it to `componentPages` in `docs/juvofy.config.mjs`.
4. Run `pnpm docs:dev`. The component appears on its daisyUI page with live examples.

## Building and deploying

```bash
pnpm docs:build
```

This command builds the site to `docs/dist` and Storybook to `docs/dist/storybook`; the top menu links to Storybook.
To host under a sub-path, set `DOCS_BASE=/sub/path/`. To link an external Storybook, set `VITE_STORYBOOK_URL`.
The build copies `index.html` to `404.html`, so client-side routes work on static hosts such as GitHub Pages.
