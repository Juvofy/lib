<script lang="ts" module>
	import type {HTMLProgressAttributes} from "svelte/elements";
	import {tw} from "@juvofy/lib/utils/tw";

	const variants = tw.prefixed(
		"progress-primary",
		"progress-secondary",
		"progress-warning",
		"progress-success",
		"progress-accent",
		"progress-info",
		"progress-neutral",
		"progress-error",
	);

	/** Leave `value` undefined for an indeterminate progress bar. */
	export interface Props extends HTMLProgressAttributes {
		children?: never;
		variant?: tw.InferPrefixed<typeof variants>;
	}
</script>

<script lang="ts">
	const {variant, max = 100, class: customClass, ...props}: Props = $props();
</script>

<progress {...props} {max} class={[customClass, "progress", variants(variant)]}></progress>
