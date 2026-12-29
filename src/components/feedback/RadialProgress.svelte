<script lang="ts" module>
	import type {HTMLAttributes} from "svelte/elements";
	import {tw} from "@juvofy/lib/utils/tw";

	const variants = tw.prefixed(
		"text-primary",
		"text-secondary",
		"text-warning",
		"text-success",
		"text-accent",
		"text-info",
		"text-neutral",
		"text-error",
	);

	export interface Props extends HTMLAttributes<HTMLDivElement> {
		/** Progress in percent (0-100). */
		value: number;
		/** CSS length for the diameter, e.g. `"12rem"`. */
		size?: string;
		/** CSS length for the ring thickness, e.g. `"2px"`. */
		thickness?: string;
		/** Color of the ring. */
		variant?: tw.InferPrefixed<typeof variants>;
	}
</script>

<script lang="ts">
	const {value, size, thickness, variant, children, class: customClass, ...props}: Props = $props();
</script>

<div
	role="progressbar"
	aria-valuenow={value}
	aria-valuemin={0}
	aria-valuemax={100}
	{...props}
	class={[customClass, "radial-progress", variants(variant)]}
	style:--value={value}
	style:--size={size}
	style:--thickness={thickness}
>
	{#if children}
		{@render children()}
	{:else}
		{value}%
	{/if}
</div>
