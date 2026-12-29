<script lang="ts" module>
	import type {Snippet} from "svelte";
	import type {HTMLAttributes} from "svelte/elements";
	import {tw} from "@juvofy/lib/utils/tw";

	const variants = tw.prefixed("alert-info", "alert-success", "alert-warning", "alert-error");
	const decorations = tw.prefixed("alert-outline", "alert-dash", "alert-soft");
	const directions = tw.prefixed("alert-vertical", "alert-horizontal");

	export interface Props extends HTMLAttributes<HTMLDivElement> {
		variant?: tw.InferPrefixed<typeof variants>;
		decoration?: tw.InferPrefixed<typeof decorations>;
		direction?: tw.InferPrefixed<typeof directions>;
		icon?: Snippet;
		actions?: Snippet;
	}
</script>

<script lang="ts">
	const {
		variant,
		decoration,
		direction,
		icon,
		actions,
		children,
		class: customClass,
		...props
	}: Props = $props();
</script>

<div
	role="alert"
	{...props}
	class={[customClass, "alert", variants(variant), decorations(decoration), directions(direction)]}
>
	{@render icon?.()}
	<div>{@render children?.()}</div>
	{#if actions}
		<div class="flex gap-2">{@render actions()}</div>
	{/if}
</div>
