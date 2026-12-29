<script lang="ts" module>
	import type {HTMLSelectAttributes} from "svelte/elements";
	import {tw} from "@juvofy/lib/utils/tw";

	const variants = tw.prefixed(
		"select-primary",
		"select-secondary",
		"select-warning",
		"select-success",
		"select-accent",
		"select-info",
		"select-neutral",
		"select-error",
	);
	const sizes = tw.prefixed("select-xs", "select-sm", "select-md", "select-lg", "select-xl");
	const decorations = tw.map({ghost: "select-ghost"});

	export interface SelectOption {
		value: string;
		label: string;
		disabled?: boolean;
	}

	export interface Props extends Omit<HTMLSelectAttributes, "size"> {
		variant?: tw.InferPrefixed<typeof variants>;
		size?: tw.InferPrefixed<typeof sizes>;
		decoration?: keyof typeof decorations;
		/** `{value: label}` map or list of options; alternatively pass `<option>`s as children. */
		options?: Record<string, string> | SelectOption[];
		/** Rendered as a disabled first option, selected while `value` is empty. */
		placeholder?: string;
	}
</script>

<script lang="ts">
	let {
		value = $bindable(),
		variant,
		size,
		decoration,
		options,
		placeholder,
		class: customClass,
		children,
		...props
	}: Props = $props();

	const items = $derived<SelectOption[]>(
		Array.isArray(options)
			? options
			: Object.entries(options ?? {}).map(([value, label]) => ({value, label})),
	);
</script>

<select
	{...props}
	bind:value
	class={[customClass, "select", variants(variant), sizes(size), decoration && decorations[decoration]]}
>
	{#if placeholder}
		<option disabled selected value="">{placeholder}</option>
	{/if}
	{#each items as item (item.value)}
		<option value={item.value} disabled={item.disabled}>{item.label}</option>
	{/each}
	{@render children?.()}
</select>
