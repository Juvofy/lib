<script lang="ts" module>
	import type {HTMLAttributes} from "svelte/elements";
	import {tw} from "@juvofy/lib/utils/tw";

	const directions = tw.prefixed("steps-horizontal", "steps-vertical");

	export interface Props extends HTMLAttributes<HTMLUListElement> {
		direction?: tw.InferPrefixed<typeof directions>;
	}
</script>

<script lang="ts">
	const {direction, class: customClass, children, ...props}: Props = $props();
</script>

<ul {...props} class={[customClass, "steps", directions(direction)]}>
	{@render children?.()}
</ul>
