# App, Dialog, and Toast

`App` is the root component of a Juvofy Lib application. It provides:

- The locale from the `lang` prop, which `Time`, `Countdown`, `Calendar`, and `DatePicker` read.
- A global `Dialog` instance for alerts, confirmations, and prompts.
- A global `Toast` queue for notifications.

```svelte
<script lang="ts">
	import App from "@juvofy/lib/App";
</script>

<App lang="cs">
	<!-- your application -->
</App>
```

`App` renders a `display: contents` wrapper with the `lang` attribute, so it doesn't affect layout.

## Access the dialog and toast with getApp

Call `getApp()` anywhere inside `App` to get the global dialog and toast:

```svelte
<script lang="ts">
	import {getApp} from "@juvofy/lib/App";
	import Button from "@juvofy/lib/components/actions/Button.svelte";

	const app = getApp();

	async function remove() {
		const confirmed = await app.dialog.fire({
			title: "Delete file?",
			body: "This cannot be undone.",
			confirmButton: "Delete",
		});
		if (confirmed) {
			app.toast.addToQueue({text: "File deleted", variant: "success"});
		}
	}
</script>

<Button variant="error" onclick={remove}>Delete</Button>
```

## Dialog prompts

`dialog.fire()` returns a promise that resolves to the entered value, or to `false` when the user cancels. The `type` option sets the input: `none` (confirm, the default), `text`, `email`, `password`, `search`, `tel`, `number`, `range`, `textarea`, `select`, `radio`, `checkbox`, `toggle`, or `file`.

```ts
const name = await app.dialog.fire({type: "text", title: "Your name", inputOptions: {placeholder: "Jane"}});
const color = await app.dialog.fire({
	type: "select",
	title: "Pick a color",
	inputOptions: {red: "Red", green: "Green"},
	value: "red",
});
```

To build a modal from your own markup, use the [`Modal`](/components/modal/) component.

## Toasts

```ts
app.toast.addToQueue({text: "Saved", variant: "success"}); // hides after 3 s
app.toast.addToQueue({text: "Connection lost", variant: "error"}, 10_000);
```

Variants: `info`, `success`, `warning`, `error`.

## Read the locale with getLocale

```svelte
<script lang="ts">
	import {getLocale} from "@juvofy/lib/App";

	const locale = $derived.by(getLocale()); // "cs"
</script>
```
