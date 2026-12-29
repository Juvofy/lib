# Utilities

The components use these TypeScript helpers, and your app can import them too. Import each one from
`@juvofy/lib/utils/<Name>`. Storybook has the generated API docs under Utils.

## Svelte helpers

### `Breakpoint`

A reactive [`MediaQuery`](https://svelte.dev/docs/svelte/svelte-reactivity#MediaQuery) for Tailwind
breakpoints. Construct it with `{up}`, `{down}`, `{up, down}` or `{exact}` and read `.current`.
`down` sets the lower bound (`min-width`) and `up` sets the upper bound (`max-width`). Like any
`MediaQuery`, it can't work during SSR.

```ts
import {Breakpoint} from "@juvofy/lib/utils/Breakpoint";

const isDesktop = new Breakpoint({down: "lg"});
const isTablet = new Breakpoint({exact: "md"});
```

### `StorageState`

A reactive wrapper around `localStorage` / `sessionStorage`. It JSON-serializes values, syncs across tabs
(`storage` event) and acts as plain in-memory state outside the browser. `.loaded` turns `true` once it
reads the stored value.

```ts
import {StorageState} from "@juvofy/lib/utils/StorageState.svelte";

const settings = new StorageState("local", "settings", {compact: false});
settings.value = {compact: true};
```

### `event(name, handler)`

A typed [attachment](https://svelte.dev/docs/svelte/svelte-attachments) that adds a DOM event listener and
removes it automatically.

```svelte
<script lang="ts">
	import {event} from "@juvofy/lib/utils/event";
</script>

<div {@attach event("pointerenter", () => console.log("enter"))}>Hover me</div>
```

### `tw`

`tw(...classes)` returns its arguments unchanged but enables Tailwind IntelliSense. `tw.map({...})` does the
same for objects. `tw.prefixed(...classes)` finds the shared prefix and returns a function mapping a typed
suffix back to the class. Every `variant` and `size` prop uses it
(see [Customize components](/docs/customize/)).

```ts
import {tw} from "@juvofy/lib/utils/tw";

const sizes = tw.prefixed("btn-sm", "btn-md", "btn-lg");
sizes("lg"); // "btn-lg"
sizes(undefined); // undefined
type Size = tw.InferPrefixed<typeof sizes>; // "sm" | "md" | "lg"
```

## General helpers

| Helper                                    | Description                                                                   |
| ----------------------------------------- | ----------------------------------------------------------------------------- |
| `assert(condition, thrown?)`              | Assertion function: throws when falsy and narrows the type                    |
| `regex(flags, ...parts)`                  | Builds a `RegExp` from `{raw}` and `{escape}` parts; flags are type-checked   |
| `range(end)` / `range(start, end, step?)` | Iterable numeric `Range`: `[...range(5)]`, `for (const i of range(0, 10, 2))` |
| `sleep(ms)`                               | Promise resolving after `ms` milliseconds                                     |

## Types

| Type                | Description                                                                          |
| ------------------- | ------------------------------------------------------------------------------------ |
| `ElementProps<Tag>` | Svelte attributes of an element plus `element` (bindable), `transition`, `in`, `out` |
| `PropsUnion<A, B>`  | Union of two prop shapes, marking the other side's keys as optional `undefined`      |
| `Constructor<T>`    | `abstract new (...args) => T`, for mixins and factories                              |
| `SpreadParameters`  | `[] \| any[]`, a constraint every `Parameters<?>` satisfies                          |
| `Position`          | `[x: number, y: number]`                                                             |
