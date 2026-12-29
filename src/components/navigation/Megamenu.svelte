<script lang="ts" module>
	import type {Snippet} from "svelte";
	import type {HTMLAttributes} from "svelte/elements";
	import {tw} from "@juvofy/lib/utils/tw";

	const sizes = tw.prefixed("megamenu-xs", "megamenu-sm", "megamenu-md", "megamenu-lg", "megamenu-xl");
	// daisyUI only has a vertical modifier, horizontal is the default
	const directions = tw.map({horizontal: "", vertical: "megamenu-vertical"});

	export interface MegamenuItem {
		label: string;
		/** Popover content opened by the item's button (max 10 items per megamenu). */
		content: Snippet;
	}

	export interface Props extends HTMLAttributes<HTMLDivElement> {
		size?: tw.InferPrefixed<typeof sizes>;
		direction?: keyof typeof directions;
		/** Popovers are as wide as the megamenu. */
		wide?: boolean;
		/** Popovers fill the whole page width. */
		full?: boolean;
		/** Items opening a popover; `children` (plain links/buttons) are rendered after them. */
		items?: MegamenuItem[];
	}
</script>

<script lang="ts">
	const {
		size,
		direction,
		wide,
		full,
		items = [],
		class: customClass,
		children,
		...props
	}: Props = $props();

	const uid = $props.id();
</script>

<div
	{...props}
	class={[
		customClass,
		"megamenu",
		sizes(size),
		direction && directions[direction],
		wide && "megamenu-wide",
		full && "megamenu-full",
	]}
>
	<span class="megamenu-active"></span>
	{#each items as item, index (index)}
		<button type="button" popovertarget="{uid}-{index}">{item.label}</button>
		<div id="{uid}-{index}" popover="auto">
			{@render item.content()}
		</div>
	{/each}
	{@render children?.()}
</div>
