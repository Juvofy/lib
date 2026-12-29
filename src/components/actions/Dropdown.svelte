<script lang="ts" module>
	import type {Snippet} from "svelte";
	import type {Attachment} from "svelte/attachments";
	import type {HTMLAttributes} from "svelte/elements";
	import {tw} from "@juvofy/lib/utils/tw";

	const placements = tw.prefixed("dropdown-top", "dropdown-bottom", "dropdown-left", "dropdown-right");
	const aligns = tw.prefixed("dropdown-start", "dropdown-center", "dropdown-end");

	export interface Props extends Omit<HTMLAttributes<HTMLUListElement>, "title"> {
		children?: never;
		name?: never;
		content: Snippet;
		root?: HTMLUListElement;
		button: Snippet<[{popover: Attachment<HTMLButtonElement>; anchorName: string}]>;
		placement?: tw.InferPrefixed<typeof placements>;
		align?: tw.InferPrefixed<typeof aligns>;
		/** Rendered as the first item with `menu-title`. */
		title?: Snippet;
	}
</script>

<script lang="ts">
	const popoverAttachment: Attachment<HTMLButtonElement> = element => {
		element.popoverTargetElement = root ?? null;
		element.style.setProperty("anchor-name", `--${id}`);
	};

	const componentId = $props.id();
	let {
		content,
		button,
		placement,
		align,
		title,
		class: customClass,
		root = $bindable(),
		popover = "auto",
		id = componentId,
		...props
	}: Props = $props();
</script>

{@render button({popover: popoverAttachment, anchorName: `--${id}`})}

<ul
	{...props}
	{popover}
	class={[
		customClass,
		"dropdown menu rounded-box bg-base-100 min-w-52 shadow-sm",
		placements(placement),
		aligns(align),
	]}
	bind:this={root}
	style:position-anchor="--{id}"
>
	{#if title}
		<li class="menu-title">{@render title()}</li>
	{/if}
	{@render content()}
</ul>
