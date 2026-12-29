<script lang="ts" module>
	import type {HTMLAttributes} from "svelte/elements";
	import {tw} from "@juvofy/lib/utils/tw";

	const kinds = tw.prefixed(
		"loading-spinner",
		"loading-dots",
		"loading-ring",
		"loading-ball",
		"loading-bars",
		"loading-infinity",
	);
	const sizes = tw.prefixed("loading-xs", "loading-sm", "loading-md", "loading-lg", "loading-xl");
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

	export interface Props extends HTMLAttributes<HTMLSpanElement> {
		children?: never;
		kind?: tw.InferPrefixed<typeof kinds>;
		size?: tw.InferPrefixed<typeof sizes>;
		/** Color of the indicator. */
		variant?: tw.InferPrefixed<typeof variants>;
	}
</script>

<script lang="ts">
	const {kind = "spinner", size, variant, class: customClass, ...props}: Props = $props();
</script>

<span
	role="status"
	aria-label="Loading"
	{...props}
	class={[customClass, "loading", kinds(kind), sizes(size), variants(variant)]}
></span>
