<script lang="ts" module>
	import type {HTMLLabelAttributes} from "svelte/elements";

	export interface Props extends HTMLLabelAttributes {
		/** Label text. Floating: floats above the field when focused/filled; inline: shown before it. */
		text?: string;
		/** Use daisyUI `floating-label` (the child input/select needs a placeholder). */
		floating?: boolean;
	}
</script>

<script lang="ts">
	const {text, floating, class: customClass, children, ...props}: Props = $props();
</script>

<label {...props} class={[customClass, floating ? "floating-label" : "label"]}>
	<span>{text}</span>
	{@render children?.()}
</label>
