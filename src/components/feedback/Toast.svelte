<script lang="ts" module>
	import Close from "@material-symbols/svg-400/rounded/close.svg?icon";
	import type {HTMLAttributes} from "svelte/elements";
	import {slide} from "svelte/transition";
	import {tw} from "@juvofy/lib/utils/tw";
	import Button from "../actions/Button.svelte";

	const variants = tw.prefixed("alert-warning", "alert-success", "alert-info", "alert-error");
	const placements = tw.prefixed("toast-top", "toast-middle", "toast-bottom");
	const aligns = tw.prefixed("toast-start", "toast-center", "toast-end");

	export interface ToastItem {
		variant?: tw.InferPrefixed<typeof variants>;
		text: string;
	}

	export interface Props extends HTMLAttributes<HTMLDivElement> {
		children?: never;
		placement?: tw.InferPrefixed<typeof placements>;
		align?: tw.InferPrefixed<typeof aligns>;
	}
</script>

<script lang="ts">
	const {class: customClass, children, placement, align, ...props}: Props = $props();
	let queue = $state.raw<ToastItem[]>([]);
	export function addToQueue(item: ToastItem, timeout = 3000) {
		queue = [...queue, item];
		setTimeout(() => {
			queue = queue.filter(i => i !== item);
		}, timeout);
	}
</script>

<div {...props} class={[customClass, "toast", placements(placement), aligns(align)]}>
	{#each queue as item (item)}
		<div class={["alert gap-2", variants(item.variant)]} out:slide>
			{item.text}
			<Button
				class="btn-circle btn-ghost btn-xs btn-square transition-all not-hover:-ml-6 not-hover:opacity-0"
				variant={item.variant}
				onclick={() => {
					queue = queue.filter(i => i !== item);
				}}
			>
				<Close class="size-[1em] fill-current" />
			</Button>
		</div>
	{/each}
</div>
