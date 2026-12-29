<script lang="ts" module>
	import type {HTMLAttributes} from "svelte/elements";
	import {tw} from "@juvofy/lib/utils/tw";

	const shapes = tw.prefixed(
		"mask-squircle",
		"mask-heart",
		"mask-hexagon",
		"mask-hexagon-2",
		"mask-decagon",
		"mask-pentagon",
		"mask-diamond",
		"mask-circle",
		"mask-star",
		"mask-star-2",
		"mask-triangle",
		"mask-triangle-2",
		"mask-triangle-3",
		"mask-triangle-4",
	);
	const halves = tw.prefixed("mask-half-1", "mask-half-2");

	export interface Props extends HTMLAttributes<HTMLElement> {
		shape?: tw.InferPrefixed<typeof shapes>;
		/** Crops only the first or second half of the mask. */
		half?: tw.InferPrefixed<typeof halves>;
		/** When given, renders an `<img>`; otherwise a `<div>` with children. */
		src?: string;
		alt?: string;
	}
</script>

<script lang="ts">
	const {shape, half, src, alt = "", class: customClass, children, ...props}: Props = $props();
</script>

{#if src}
	<img {...props} {src} {alt} class={[customClass, "mask", shapes(shape), halves(half)]} />
{:else}
	<div {...props} class={[customClass, "mask", shapes(shape), halves(half)]}>
		{@render children?.()}
	</div>
{/if}
