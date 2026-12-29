<script lang="ts" module>
	import type {HTMLAttributes} from "svelte/elements";
	import {tw} from "@juvofy/lib/utils/tw";

	const directions = tw.prefixed("stats-horizontal", "stats-vertical");

	export interface Props extends HTMLAttributes<HTMLDivElement> {
		direction?: tw.InferPrefixed<typeof directions>;
	}
</script>

<script lang="ts">
	const {direction, class: customClass, children, ...props}: Props = $props();
</script>

<div {...props} class={[customClass, "stats", directions(direction)]}>
	{@render children?.()}
</div>
