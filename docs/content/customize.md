# Customize components

## With classes

Every component accepts `class`, merged into its root element's classes. Tailwind utilities and daisyUI
classes without a dedicated prop go there:

```svelte
<Button variant="primary" shape="block" class="md:btn-wide">Responsive width</Button>
<Badge size="lg" class="gap-2 font-mono">v1.3.0</Badge>
```

Props can't be responsive, so put responsive daisyUI variants such as `sm:btn-sm` and `lg:menu-horizontal` in
`class`.

## With CSS variables and themes

daisyUI components read CSS variables such as `--radius-box` and `--color-primary`. Change them globally with a
custom theme or locally with `style`:

```svelte
<Card style="--radius-box: 0" class="bg-base-200">Square corners</Card>
```

See [daisyUI customize](/daisyui/customize/), [themes](/daisyui/themes/) and
[utilities & variables](/daisyui/utilities/).

## Juvofy utilities in `app.tw.css`

`app.tw.css` adds these utilities on top of daisyUI:

| Utility                                                     | Effect                                                          |
| ----------------------------------------------------------- | --------------------------------------------------------------- |
| `box-base-100` … `box-base-300`                             | background + matching content color                             |
| `box-primary`, `box-secondary`, `box-accent`, `box-neutral` | background + `*-content` text color                             |
| `box-info`, `box-success`, `box-warning`, `box-error`       | background + `*-content` text color                             |
| `range-thin`                                                | thin range track with a filled progress part (used by `Slider`) |

## Typed class maps with `tw`

The [`tw`](/docs/utilities/) helper is what the components use to turn props into classes. Use it in your
own components to get the same typed API:

```svelte
<script lang="ts" module>
	import {tw} from "@juvofy/lib/utils/tw";

	const variants = tw.prefixed("alert-info", "alert-success", "alert-warning", "alert-error");

	export interface Props {
		variant?: tw.InferPrefixed<typeof variants>; // "info" | "success" | "warning" | "error"
	}
</script>

<script lang="ts">
	const {variant}: Props = $props();
</script>

<div class={["alert", variants(variant)]}>…</div>
```

## Writing your own components

To match the library components:

- forward rest props to the root element and merge `class`,
- name props `variant` / `size` / `decoration` / `direction` / `placement`,
- expose state as `$bindable()` props,
- prefer native elements (`<dialog>`, `<details>`, `popover`) over JavaScript.
