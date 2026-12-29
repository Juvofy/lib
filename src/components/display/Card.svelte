<script lang="ts" module>
	import type {Snippet} from "svelte";
	import type {HTMLAttributes} from "svelte/elements";
	import {tw} from "@juvofy/lib/utils/tw";

	const sizes = tw.prefixed("card-xs", "card-sm", "card-md", "card-lg", "card-xl");
	const decorations = tw.prefixed("card-border", "card-dash");

	export interface Props extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
		image?: Snippet;
		/** Rendered as `card-title` heading at the top of the body. */
		title?: Snippet;
		/** Rendered as right-aligned `card-actions` at the end of the body. */
		actions?: Snippet;
		decoration?: tw.InferPrefixed<typeof decorations>;
		size?: tw.InferPrefixed<typeof sizes>;
	}
</script>

<script lang="ts">
	const {
		children,
		image,
		title,
		actions,
		class: customClass,
		decoration,
		size,
		...props
	}: Props = $props();
</script>

<div {...props} class={[customClass, "card", sizes(size), decorations(decoration)]}>
	{#if image}
		<figure>
			{@render image()}
		</figure>
	{/if}
	<div class="card-body">
		{#if title}
			<h2 class="card-title">{@render title()}</h2>
		{/if}
		{@render children?.()}
		{#if actions}
			<div class="card-actions justify-end">{@render actions()}</div>
		{/if}
	</div>
</div>
