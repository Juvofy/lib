<script lang="ts" module>
	import type {Snippet} from "svelte";
	import type {HTMLDialogAttributes} from "svelte/elements";
	import {tw} from "@juvofy/lib/utils/tw";

	const placements = tw.prefixed("modal-top", "modal-middle", "modal-bottom", "modal-start", "modal-end");

	export interface Props extends Omit<HTMLDialogAttributes, "title" | "open"> {
		/** Whether the modal is shown (synced with `showModal()` / `close()`). */
		open?: boolean;
		title?: string | Snippet;
		actions?: Snippet;
		placement?: tw.InferPrefixed<typeof placements>;
		/** Close the modal when the backdrop is clicked. */
		closeOnBackdrop?: boolean;
		element?: HTMLDialogElement;
	}
</script>

<script lang="ts">
	let {
		open = $bindable(false),
		element = $bindable(),
		title,
		actions,
		placement,
		closeOnBackdrop = true,
		children,
		onclose,
		class: customClass,
		...props
	}: Props = $props();

	const titleId = $props.id();

	$effect(() => {
		if (open && element && !element.open) {
			element.showModal();
		} else if (!open && element?.open) {
			element.close();
		}
	});
</script>

<dialog
	aria-labelledby={title ? titleId : undefined}
	{...props}
	bind:this={element}
	onclose={event => {
		open = false;
		onclose?.(event);
	}}
	class={[customClass, "modal", placements(placement)]}
>
	<div class="modal-box">
		{#if typeof title === "string"}
			<h3 id={titleId} class="text-lg font-bold">{title}</h3>
		{:else if title}
			<div id={titleId}>{@render title()}</div>
		{/if}
		{@render children?.()}
		{#if actions}
			<div class="modal-action">{@render actions()}</div>
		{/if}
	</div>
	{#if closeOnBackdrop}
		<form method="dialog" class="modal-backdrop">
			<button>close</button>
		</form>
	{/if}
</dialog>
