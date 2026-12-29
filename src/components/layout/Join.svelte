<script lang="ts" module>
	import type {HTMLAttributes} from "svelte/elements";
	import {tw} from "@juvofy/lib/utils/tw";

	const directions = tw.prefixed("join-horizontal", "join-vertical");

	/** Groups items together. Give each child the `join-item` class (e.g. `<Button class="join-item">`). */
	export interface Props extends HTMLAttributes<HTMLDivElement> {
		direction?: tw.InferPrefixed<typeof directions>;
	}
</script>

<script lang="ts">
	const {direction, class: customClass, children, ...props}: Props = $props();
</script>

<div {...props} class={[customClass, "join", directions(direction)]}>
	{@render children?.()}
</div>
