# Use with Juvofy

All Juvofy Lib components follow the conventions on this page. To use a component, find the daisyUI
class in the Class names table on its page and use the prop from the Juvofy Lib column.

## Importing components

Each component is a single file. Import it by its path (category and name); every component page lists
its import path:

```svelte
<script lang="ts">
	import Button from "@juvofy/lib/components/actions/Button.svelte";
	import Card from "@juvofy/lib/components/display/Card.svelte";
	import Select from "@juvofy/lib/components/controls/Select.svelte";
</script>
```

Categories: `actions`, `controls`, `display`, `feedback`, `navigation`, `layout`, `mockup`, `html`, `aot`.

## Classes become props

Juvofy groups daisyUI modifier classes into typed props and drops the prefix:

| daisyUI class                                         | Juvofy prop  | Example                         |
| ----------------------------------------------------- | ------------ | ------------------------------- |
| `btn-primary`, `badge-error`, … (color)               | `variant`    | `<Button variant="primary">`    |
| `btn-lg`, `badge-xs`, … (size)                        | `size`       | `<Badge size="xs">`             |
| `btn-outline`, `badge-soft`, … (style)                | `decoration` | `<Button decoration="outline">` |
| `menu-horizontal`, `stats-vertical`, …                | `direction`  | `<Menu direction="horizontal">` |
| `tooltip-left`, `modal-bottom`, `divider-start`, …    | `placement`  | `<Modal placement="bottom">`    |
| `table-zebra`, `link-hover`, `btn-active`, … (on/off) | boolean prop | `<Table zebra>`                 |

Each prop is a TypeScript literal union, so your editor autocompletes values and rejects typos.

## Plain attributes and `class` still work

Attributes that aren't component props go to the root element: `id`, `aria-*`, event handlers, `style`,
and `class`. Juvofy merges `class` with the generated classes, so use it for layout utilities or for
daisyUI classes that have no prop:

```svelte
<Button variant="primary" shape="wide" class="mt-4" onclick={save}>Save</Button>
<Card class="bg-base-100 w-96 shadow-sm">…</Card>
```

## Attributes for inner elements

Some components render more than one element. Props such as `wrapper` (Table), `content` (Hero),
`summary` (Collapse) and `inner` (MenuItem) take an attribute object for the inner element. Its `class`
is merged with the component's own classes. Wrap class strings outside the `class` attribute in `tw()`
so the Tailwind tooling picks them up:

```svelte
<script lang="ts">
	import {tw} from "@juvofy/lib/utils/tw";
</script>

<Table zebra wrapper={{class: tw("max-h-96")}}>…</Table>
<Avatar innerClass={tw("w-10 rounded-full")}>…</Avatar>
```

## Content: `children` and snippets

The main content is `children`. Other parts of a component are named
[snippets](https://svelte.dev/docs/svelte/snippet), for example `title`, `actions`, `start`/`end`, and `figure`:

```svelte
<Modal bind:open title="Delete file?">
	This cannot be undone.
	{#snippet actions()}
		<Button onclick={() => (open = false)}>Cancel</Button>
		<Button variant="error" onclick={remove}>Delete</Button>
	{/snippet}
</Modal>
```

Some snippets receive arguments. For example, the `Dropdown` `button` snippet gets the popover attachment:

```svelte
<Dropdown>
	{#snippet button({popover})}
		<Button {@attach popover}>Open</Button>
	{/snippet}
	{#snippet content()}
		<MenuItem href="/profile">Profile</MenuItem>
	{/snippet}
</Dropdown>
```

## Two-way binding

Stateful components expose `$bindable()` props such as `checked`, `value`, `open`, `page`, and `files`:

```svelte
<script lang="ts">
	import Toggle from "@juvofy/lib/components/controls/Toggle.svelte";
	import Select from "@juvofy/lib/components/controls/Select.svelte";

	let enabled = $state(false);
	let fruit = $state("");
</script>

<Toggle bind:checked={enabled} variant="success" label="Notifications" />
<Select bind:value={fruit} placeholder="Pick a fruit" options={{apple: "Apple", pear: "Pear"}} />
```

## Instance methods

You control a few components through `bind:this`, for example `Dialog.fire()` or `Toast.addToQueue()`.
The Props & API section of the component page lists their methods. [`<App>`](/docs/app/) provides the
global instances.

## Use daisyUI classes when no component exists

`app.tw.css` includes daisyUI, so every daisyUI class works in any Svelte markup. You can paste the
daisyUI examples from each component page into a `.svelte` file; translate inline event handlers to
Svelte syntax:

```svelte
<!-- daisyUI docs: onclick="my_modal.showModal()" -->
<button class="btn" onclick={() => dialog.showModal()}>Open</button>
<dialog bind:this={dialog} class="modal">…</dialog>
```

Prefer the Svelte component when one exists. It adds typed props, accessibility attributes, and state
handling.

## Themes

All daisyUI themes work. Switch them with `data-theme` on any element, or with the
[`ThemeController`](/components/theme-controller/) component. See [daisyUI themes](/daisyui/themes/) and
[colors](/daisyui/colors/).
