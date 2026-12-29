<script lang="ts" module>
	import type {Snippet} from "svelte";
	import type {HTMLInputAttributes} from "svelte/elements";
	import {tw} from "@juvofy/lib/utils/tw";

	const variants = tw.prefixed(
		"radio-primary",
		"radio-secondary",
		"radio-warning",
		"radio-success",
		"radio-accent",
		"radio-info",
		"radio-neutral",
		"radio-error",
	);
	const sizes = tw.prefixed("radio-xs", "radio-sm", "radio-md", "radio-lg", "radio-xl");

	export interface Props extends Omit<HTMLInputAttributes, "size" | "type"> {
		variant?: tw.InferPrefixed<typeof variants>;
		size?: tw.InferPrefixed<typeof sizes>;
		/** Text next to the input; wraps both in a `<label class="label">`. */
		label?: string | Snippet;
	}
</script>

<script lang="ts">
	let {group = $bindable(), variant, size, label, class: customClass, ...props}: Props = $props();
</script>

{#snippet input()}
	<input
		{...props}
		type="radio"
		bind:group
		class={[customClass, "radio", variants(variant), sizes(size)]}
	/>
{/snippet}

{#if label}
	<label class="label">
		{@render input()}
		{#if typeof label === "string"}
			{label}
		{:else}
			{@render label()}
		{/if}
	</label>
{:else}
	{@render input()}
{/if}
