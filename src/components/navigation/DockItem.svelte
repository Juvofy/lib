<script lang="ts" module>
	import type {Snippet} from "svelte";
	import type {HTMLButtonAttributes} from "svelte/elements";

	export interface Props extends HTMLButtonAttributes {
		active?: boolean;
		label?: string;
		icon?: Snippet;
	}
</script>

<script lang="ts">
	const {active, label, icon, class: customClass, children, ...props}: Props = $props();
</script>

<button
	type="button"
	aria-current={active ? "page" : undefined}
	{...props}
	class={[customClass, active && "dock-active"]}
>
	{@render icon?.()}
	{#if label}
		<span class="dock-label">{label}</span>
	{/if}
	{@render children?.()}
</button>
