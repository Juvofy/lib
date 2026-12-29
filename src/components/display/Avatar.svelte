<script lang="ts" module>
	import type {ClassValue, HTMLAttributes} from "svelte/elements";
	import {tw} from "@juvofy/lib/utils/tw";

	const presences = tw.prefixed("avatar-online", "avatar-offline");
	// Same shape list as Mask.svelte (not exported there).
	const masks = tw.prefixed(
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

	export interface Props extends HTMLAttributes<HTMLDivElement> {
		/** Image URL. Without it, `children` are rendered as a placeholder. */
		src?: string;
		alt?: string;
		presence?: tw.InferPrefixed<typeof presences>;
		/** Classes for the inner wrapper (size, rounding, colors), e.g. `w-24 rounded-full`. */
		innerClass?: ClassValue;
		/** daisyUI mask shape applied to the inner wrapper, e.g. `squircle`. */
		mask?: tw.InferPrefixed<typeof masks>;
	}
</script>

<script lang="ts">
	const {
		src,
		alt = "",
		presence,
		innerClass,
		mask,
		class: customClass,
		children,
		...props
	}: Props = $props();
</script>

<div {...props} class={[customClass, "avatar", presences(presence), !src && "avatar-placeholder"]}>
	<div class={[innerClass, mask && ["mask", masks(mask)]]}>
		{#if src}
			<img {src} {alt} />
		{:else}
			{@render children?.()}
		{/if}
	</div>
</div>
