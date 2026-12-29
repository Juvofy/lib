<script lang="ts" module>
	import type {Snippet} from "svelte";
	import type {HTMLAttributes} from "svelte/elements";
	import {tw} from "@juvofy/lib/utils/tw";

	const horizontals = tw.prefixed("indicator-start", "indicator-center", "indicator-end");
	const verticals = tw.prefixed("indicator-top", "indicator-middle", "indicator-bottom");

	export interface Props extends HTMLAttributes<HTMLDivElement> {
		/** Content placed on the corner of the children (e.g. a Badge). */
		item: Snippet;
		horizontal?: tw.InferPrefixed<typeof horizontals>;
		vertical?: tw.InferPrefixed<typeof verticals>;
	}
</script>

<script lang="ts">
	const {item, horizontal, vertical, class: customClass, children, ...props}: Props = $props();
</script>

<div {...props} class={[customClass, "indicator"]}>
	<span class={["indicator-item", horizontals(horizontal), verticals(vertical)]}>
		{@render item()}
	</span>
	{@render children?.()}
</div>
