<script lang="ts" module>
	import type {HTMLAttributes} from "svelte/elements";
	import {tw} from "@juvofy/lib/utils/tw";

	const sizes = tw.prefixed("dock-xs", "dock-sm", "dock-md", "dock-lg", "dock-xl");

	export interface Props extends HTMLAttributes<HTMLDivElement> {
		size?: tw.InferPrefixed<typeof sizes>;
	}
</script>

<script lang="ts">
	const {size, class: customClass, children, ...props}: Props = $props();
</script>

<div {...props} class={[customClass, "dock", sizes(size)]}>
	{@render children?.()}
</div>
