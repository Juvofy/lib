<script lang="ts" module>
	import type {HTMLAttributes} from "svelte/elements";
	import {tw} from "@juvofy/lib/utils/tw";

	const sizes = tw.prefixed("kbd-xs", "kbd-sm", "kbd-md", "kbd-lg", "kbd-xl");

	export interface Props extends HTMLAttributes<HTMLElement> {
		size?: tw.InferPrefixed<typeof sizes>;
	}
</script>

<script lang="ts">
	const {size, children, class: customClass, ...props}: Props = $props();
</script>

<kbd {...props} class={[customClass, "kbd", sizes(size)]}>{@render children?.()}</kbd>
