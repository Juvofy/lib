<script lang="ts" module>
	import type {HTMLAttributes} from "svelte/elements";
	import {tw} from "@juvofy/lib/utils/tw";

	const directions = tw.prefixed("footer-horizontal", "footer-vertical");

	export interface Props extends HTMLAttributes<HTMLElement> {
		direction?: tw.InferPrefixed<typeof directions>;
		centered?: boolean;
	}
</script>

<script lang="ts">
	const {direction, centered, class: customClass, children, ...props}: Props = $props();
</script>

<footer {...props} class={[customClass, "footer", directions(direction), centered && "footer-center"]}>
	{@render children?.()}
</footer>
