<script lang="ts" module>
	import type {HTMLAttributes} from "svelte/elements";
	import {tw} from "@juvofy/lib/utils/tw";

	const placements = tw.prefixed("stack-top", "stack-bottom", "stack-start", "stack-end");

	export interface Props extends HTMLAttributes<HTMLDivElement> {
		placement?: tw.InferPrefixed<typeof placements>;
	}
</script>

<script lang="ts">
	const {placement, class: customClass, children, ...props}: Props = $props();
</script>

<div {...props} class={[customClass, "stack", placements(placement)]}>
	{@render children?.()}
</div>
