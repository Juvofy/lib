<script lang="ts" module>
	import type {Snippet} from "svelte";
	import type {HTMLAttributes} from "svelte/elements";

	export interface Props extends HTMLAttributes<HTMLDivElement> {
		start?: Snippet;
		center?: Snippet;
		end?: Snippet;
	}
</script>

<script lang="ts">
	const {start, center, end, class: customClass, children, ...props}: Props = $props();
</script>

<div {...props} class={[customClass, "navbar"]}>
	{#if start}
		<div class="navbar-start">{@render start()}</div>
	{/if}
	{#if center}
		<div class="navbar-center">{@render center()}</div>
	{/if}
	{#if end}
		<div class="navbar-end">{@render end()}</div>
	{/if}
	{@render children?.()}
</div>
