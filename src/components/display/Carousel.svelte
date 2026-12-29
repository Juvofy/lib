<script lang="ts" module>
	import type {HTMLAttributes} from "svelte/elements";
	import {tw} from "@juvofy/lib/utils/tw";

	const snaps = tw.prefixed("carousel-start", "carousel-center", "carousel-end");
	const directions = tw.prefixed("carousel-horizontal", "carousel-vertical");

	export interface Props extends HTMLAttributes<HTMLDivElement> {
		snap?: tw.InferPrefixed<typeof snaps>;
		direction?: tw.InferPrefixed<typeof directions>;
	}
</script>

<script lang="ts">
	const {snap, direction, class: customClass, children, ...props}: Props = $props();
</script>

<div {...props} class={[customClass, "carousel", snaps(snap), directions(direction)]}>
	{@render children?.()}
</div>
