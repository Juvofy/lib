<script lang="ts" module>
	import type {HTMLAnchorAttributes} from "svelte/elements";
	import {tw} from "@juvofy/lib/utils/tw";

	const variants = tw.prefixed(
		"link-primary",
		"link-secondary",
		"link-warning",
		"link-success",
		"link-accent",
		"link-info",
		"link-neutral",
		"link-error",
	);

	export interface Props extends HTMLAnchorAttributes {
		variant?: tw.InferPrefixed<typeof variants>;
		hover?: boolean;
	}
</script>

<script lang="ts">
	const {variant, hover, class: customClass, children, ...props}: Props = $props();
</script>

<a {...props} class={[customClass, "link", variants(variant), hover && "link-hover"]}>
	{@render children?.()}
</a>
