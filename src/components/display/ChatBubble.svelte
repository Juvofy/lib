<script lang="ts" module>
	import type {Snippet} from "svelte";
	import type {HTMLAttributes} from "svelte/elements";
	import {tw} from "@juvofy/lib/utils/tw";

	const sides = tw.prefixed("chat-start", "chat-end");
	const variants = tw.prefixed(
		"chat-bubble-primary",
		"chat-bubble-secondary",
		"chat-bubble-accent",
		"chat-bubble-neutral",
		"chat-bubble-info",
		"chat-bubble-success",
		"chat-bubble-warning",
		"chat-bubble-error",
	);

	export interface Props extends HTMLAttributes<HTMLDivElement> {
		side?: tw.InferPrefixed<typeof sides>;
		variant?: tw.InferPrefixed<typeof variants>;
		/** Author image, typically an `Avatar`. */
		image?: Snippet;
		header?: Snippet;
		footer?: Snippet;
	}
</script>

<script lang="ts">
	const {
		side = "start",
		variant,
		image,
		header,
		footer,
		class: customClass,
		children,
		...props
	}: Props = $props();
</script>

<div {...props} class={[customClass, "chat", sides(side)]}>
	{#if image}
		<div class="chat-image">{@render image()}</div>
	{/if}
	{#if header}
		<div class="chat-header">{@render header()}</div>
	{/if}
	<div class={["chat-bubble", variants(variant)]}>
		{@render children?.()}
	</div>
	{#if footer}
		<div class="chat-footer">{@render footer()}</div>
	{/if}
</div>
