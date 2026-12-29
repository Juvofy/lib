<script lang="ts" module>
	import type {ClassValue, HTMLAttributes} from "svelte/elements";
	import {tw} from "@juvofy/lib/utils/tw";

	const variants = tw.prefixed(
		"bg-primary",
		"bg-secondary",
		"bg-warning",
		"bg-success",
		"bg-accent",
		"bg-info",
		"bg-neutral",
		"bg-error",
	);
	const sizes = tw.prefixed("rating-xs", "rating-sm", "rating-md", "rating-lg", "rating-xl");
	const masks = tw.prefixed("mask-star", "mask-star-2", "mask-heart");

	export interface Props extends HTMLAttributes<HTMLDivElement> {
		/** Selected rating, `0` when cleared. Steps by `0.5` when `half` is set. */
		value?: number;
		max?: number;
		variant?: tw.InferPrefixed<typeof variants>;
		size?: tw.InferPrefixed<typeof sizes>;
		mask?: tw.InferPrefixed<typeof masks>;
		/** Allow half steps. */
		half?: boolean;
		/** Add a hidden first radio so the rating can be cleared. */
		clearable?: boolean;
		/** Classes applied to every item (e.g. a custom `bg-*` color). */
		itemClass?: ClassValue;
		/** Radio group name, generated when omitted. */
		name?: string;
		disabled?: boolean;
	}
</script>

<script lang="ts">
	const componentId = $props.id();
	let {
		value = $bindable(0),
		max = 5,
		variant,
		size,
		mask = "star",
		half,
		clearable,
		itemClass,
		name = componentId,
		disabled,
		class: customClass,
		...props
	}: Props = $props();

	const step = $derived(half ? 0.5 : 1);
	const steps = $derived(Array.from({length: max / step}, (_, i) => (i + 1) * step));
</script>

<div {...props} class={[customClass, "rating", sizes(size), half && "rating-half"]}>
	{#if clearable}
		<input
			type="radio"
			class="rating-hidden"
			{name}
			{disabled}
			value={0}
			aria-label="0"
			bind:group={value}
		/>
	{/if}
	{#each steps as n (n)}
		<input
			type="radio"
			class={[
				itemClass,
				"mask",
				masks(mask),
				variants(variant),
				half && (n % 1 ? "mask-half-1" : "mask-half-2"),
			]}
			{name}
			{disabled}
			value={n}
			aria-label="{n} / {max}"
			bind:group={value}
		/>
	{/each}
</div>
