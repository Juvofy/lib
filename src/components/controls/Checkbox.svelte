<script lang="ts" module>
	import type {Snippet} from "svelte";
	import type {HTMLInputAttributes} from "svelte/elements";
	import {tw} from "@juvofy/lib/utils/tw";

	const variants = tw.prefixed(
		"checkbox-primary",
		"checkbox-secondary",
		"checkbox-warning",
		"checkbox-success",
		"checkbox-accent",
		"checkbox-info",
		"checkbox-neutral",
		"checkbox-error",
	);
	const sizes = tw.prefixed("checkbox-xs", "checkbox-sm", "checkbox-md", "checkbox-lg", "checkbox-xl");

	export interface Props extends Omit<HTMLInputAttributes, "size" | "type"> {
		variant?: tw.InferPrefixed<typeof variants>;
		size?: tw.InferPrefixed<typeof sizes>;
		indeterminate?: boolean;
		/** Text next to the input; wraps both in a `<label class="label">`. */
		label?: string | Snippet;
	}
</script>

<script lang="ts">
	let {
		checked = $bindable(false),
		indeterminate = $bindable(false),
		variant,
		size,
		label,
		class: customClass,
		...props
	}: Props = $props();
</script>

{#snippet input()}
	<input
		{...props}
		type="checkbox"
		bind:checked
		bind:indeterminate
		class={[customClass, "checkbox", variants(variant), sizes(size)]}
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
