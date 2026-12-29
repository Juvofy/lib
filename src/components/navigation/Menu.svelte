<script lang="ts" module>
	import type {Snippet} from "svelte";
	import type {HTMLAttributes} from "svelte/elements";
	import {tw} from "@juvofy/lib/utils/tw";

	const sizes = tw.prefixed("menu-xs", "menu-sm", "menu-md", "menu-lg", "menu-xl");
	const directions = tw.prefixed("menu-horizontal", "menu-vertical");

	export interface Props extends Omit<HTMLAttributes<HTMLUListElement>, "title"> {
		size?: tw.InferPrefixed<typeof sizes>;
		direction?: tw.InferPrefixed<typeof directions>;
		/** Rendered as the first item with `menu-title`. */
		title?: Snippet;
	}
</script>

<script lang="ts">
	const {size, direction, title, class: customClass, children, ...props}: Props = $props();
</script>

<ul {...props} class={[customClass, "menu", sizes(size), directions(direction)]}>
	{#if title}
		<li class="menu-title">{@render title()}</li>
	{/if}
	{@render children?.()}
</ul>
