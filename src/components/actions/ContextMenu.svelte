<script lang="ts" module>
	import {createContext, type Snippet} from "svelte";
	import type {Attachment} from "svelte/attachments";
	import {SvelteMap} from "svelte/reactivity";
	import {event} from "@juvofy/lib/utils/event";
	import type {Position} from "@juvofy/lib/utils/Position";
	import {escapeOnBackdrop} from "./Dialog.svelte";

	export interface ContextMenuInterface {
		contextMenu: Attachment<HTMLElement>;
		close: VoidFunction;
		open(this: void, x: number, y: number): void;
	}

	export interface Props {
		content: Snippet<[ContextMenuInterface]>;
		menu: Snippet;

		children?: undefined;
		oncontextmenu?: undefined;
	}

	export type SubmenuData = [content: Snippet, opener?: HTMLButtonElement];
	export const MIN_SCREEN_OFFSET = 4;

	const [getSubmenu, setSubmenu] = createContext<SvelteMap<string, SubmenuData>>();
	export {getSubmenu};
</script>

<script lang="ts">
	const {content, menu}: Props = $props();

	let desiredPosition = $state<Position>([0, 0]);

	let menuWidth = $state(0);
	let menuHeight = $state(0);
	let screenWidth = $state(0);
	let screenHeight = $state(0);

	const [left, top] = $derived.by(() => {
		const [x, y] = desiredPosition;
		const maxX = screenWidth - menuWidth;
		const maxY = screenHeight - menuHeight;
		const minX = 0;
		const minY = 0;
		const clampedX = Math.max(minX, Math.min(x, maxX));
		const clampedY = Math.max(minY, Math.min(y, maxY));
		return [`${clampedX}px`, `${clampedY}px`];
	});

	const submenuItems = new SvelteMap<string, SubmenuData>();

	function clear() {
		submenuItems.clear();
		submenuItems.set("$self", [menu]);
	}

	export function open(x: number, y: number) {
		desiredPosition = [x, y];
		dialog?.showModal();
	}

	export function close() {
		dialog?.close();
	}

	let dialog = $state<HTMLDialogElement>();

	clear();
	setSubmenu(submenuItems);
</script>

<svelte:window bind:innerHeight={screenHeight} bind:innerWidth={screenWidth} />

{@render content({
	close,
	open,
	contextMenu: event("contextmenu", e => {
		if (dialog !== undefined) {
			e.preventDefault();
			e.stopPropagation();
			open(e.clientX, e.clientY);
		}
	}),
})}

<dialog
	role="menu"
	class="fixed m-0 overflow-hidden border-0 bg-transparent p-0"
	style:left
	style:top
	onclose={clear}
	onclick={escapeOnBackdrop}
	bind:this={dialog}
>
	<div
		bind:clientHeight={menuHeight}
		bind:clientWidth={menuWidth}
		style:--divider-m="0"
		class={[
			"m-0 bg-transparent backdrop:bg-transparent",
			"pointer-events-none flex gap-px border-0 p-0",
		]}
	>
		{#each submenuItems.values() as submenu (submenu)}
			{const [item, button] = $derived(submenu)}
			<form
				method="dialog"
				class="bg-base-200 rounded-box h-fit"
				style:margin-top="{button?.parentElement?.offsetTop ?? 0}px"
				onsubmit={e => {
					e.submitter?.dispatchEvent(new Event("contextmenu:action"));
				}}
			>
				<ul class="menu pointer-events-auto h-fit shadow [&_hr]:hidden">
					{@render item()}
				</ul>
			</form>
		{/each}
	</div>
</dialog>
