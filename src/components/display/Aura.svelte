<script lang="ts" module>
	import type {HTMLAttributes} from "svelte/elements";
	import {tw} from "@juvofy/lib/utils/tw";

	const decorations = tw.prefixed(
		"aura-dual",
		"aura-rainbow",
		"aura-holo",
		"aura-gold",
		"aura-silver",
		"aura-glow",
	);
	const sizes = tw.prefixed("aura-xs", "aura-sm", "aura-md", "aura-lg", "aura-xl");

	export interface Props extends HTMLAttributes<HTMLDivElement> {
		decoration?: tw.InferPrefixed<typeof decorations>;
		size?: tw.InferPrefixed<typeof sizes>;
	}
</script>

<script lang="ts">
	const {decoration, size, class: customClass, children, ...props}: Props = $props();
</script>

<div {...props} class={[customClass, "aura", decorations(decoration), sizes(size)]}>
	{@render children?.()}
</div>
