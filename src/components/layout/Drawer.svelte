<script lang="ts" module>
	import type {Snippet} from "svelte";
	import type {HTMLAttributes} from "svelte/elements";

	export interface Props extends HTMLAttributes<HTMLDivElement> {
		/** Whether the sidebar is open. Bind to it to open/close the drawer programmatically. */
		open?: boolean;
		/** Puts the sidebar on the other (end) side. */
		end?: boolean;
		/** Keeps the sidebar always open on large screens. */
		responsive?: boolean;
		/** Sidebar content. */
		side: Snippet;
	}
</script>

<script lang="ts">
	let {
		open = $bindable(false),
		end,
		responsive,
		side,
		class: customClass,
		children,
		...props
	}: Props = $props();

	const id = $props.id();
</script>

<div {...props} class={[customClass, "drawer", end && "drawer-end", responsive && "lg:drawer-open"]}>
	<input {id} type="checkbox" class="drawer-toggle" bind:checked={open} />
	<div class="drawer-content">
		{@render children?.()}
	</div>
	<div class="drawer-side">
		<label for={id} aria-label="close sidebar" class="drawer-overlay"></label>
		{@render side()}
	</div>
</div>
