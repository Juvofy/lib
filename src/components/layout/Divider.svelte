<script lang="ts" module>
	import type {HTMLAttributes} from "svelte/elements";
	import {tw} from "@juvofy/lib/utils/tw";

	const variants = tw.prefixed(
		"divider-primary",
		"divider-secondary",
		"divider-warning",
		"divider-success",
		"divider-accent",
		"divider-info",
		"divider-neutral",
		"divider-error",
	);
	const directions = tw.prefixed("divider-horizontal", "divider-vertical");
	const placements = tw.prefixed("divider-start", "divider-end");

	export interface Props extends HTMLAttributes<HTMLDivElement> {
		variant?: tw.InferPrefixed<typeof variants>;
		direction?: tw.InferPrefixed<typeof directions>;
		placement?: tw.InferPrefixed<typeof placements>;
	}
</script>

<script lang="ts">
	const {variant, direction, placement, class: customClass, children, ...props}: Props = $props();
</script>

<div
	role="separator"
	{...props}
	class={[customClass, "divider", variants(variant), directions(direction), placements(placement)]}
>
	{@render children?.()}
</div>
