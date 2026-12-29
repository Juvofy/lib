<script lang="ts" module>
	import type {Snippet} from "svelte";
	import type {HTMLButtonAttributes} from "svelte/elements";
	import {getTabContext} from "./Tabs.svelte";

	export interface Props extends HTMLButtonAttributes {
		id: string;
		label: string | Snippet;

		children: Snippet;
		tab?: string;
		/** Value of `--tab-bg` (active tab background in `lift` variant). */
		tabBg?: string;
		type?: undefined;
		role?: undefined;
	}
</script>

<script lang="ts">
	const {class: customClass, label, children, id, tabBg = "#1e1e1e", ...props}: Props = $props();
	const tabs = getTabContext();
	const isActive = $derived.by(() => {
		if (tabs.content.has(tabs.current)) {
			return tabs.current === id;
		}
		return tabs.content.keys().next().value === id;
	});

	$effect(() => {
		tabs.content.set(id, children);
		return () => {
			tabs.content.delete(id);
		};
	});
</script>

<button
	onclick={() => {
		tabs.current = id;
	}}
	{...props}
	type="button"
	role="tab"
	class={[customClass, "tab"]}
	style:--tab-bg={tabBg}
	aria-selected={isActive}
>
	{#if typeof label === "string"}
		{label}
	{:else}
		{@render label()}
	{/if}
</button>
