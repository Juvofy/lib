<script lang="ts" module>
	import type {Snippet} from "svelte";
	import type {HTMLLiAttributes} from "svelte/elements";
	import {tw} from "@juvofy/lib/utils/tw";

	const variants = tw.prefixed(
		"step-primary",
		"step-secondary",
		"step-warning",
		"step-success",
		"step-accent",
		"step-info",
		"step-neutral",
		"step-error",
	);

	export interface Props extends HTMLLiAttributes {
		variant?: tw.InferPrefixed<typeof variants>;
		icon?: Snippet;
		/** Text shown inside the step circle (`data-content`). */
		content?: string;
	}
</script>

<script lang="ts">
	const {variant, icon, content, class: customClass, children, ...props}: Props = $props();
</script>

<li {...props} data-content={content} class={[customClass, "step", variants(variant)]}>
	{#if icon}
		<span class="step-icon">{@render icon()}</span>
	{/if}
	{@render children?.()}
</li>
