<script lang="ts" module>
	import type {Snippet} from "svelte";
	import type {HTMLAttributes, HTMLDetailsAttributes} from "svelte/elements";
	import {tw} from "@juvofy/lib/utils/tw";

	const icons = tw.prefixed("collapse-arrow", "collapse-plus");

	export interface Props extends Omit<HTMLDetailsAttributes, "title"> {
		title: Snippet;
		icon?: tw.InferPrefixed<typeof icons>;
		/** Props for the `<summary>` title element. */
		summary?: HTMLAttributes<HTMLElement>;
	}
</script>

<script lang="ts">
	let {
		title,
		icon,
		summary,
		open = $bindable(false),
		class: customClass,
		children,
		...props
	}: Props = $props();
</script>

<details {...props} bind:open class={[customClass, "collapse", icons(icon)]}>
	<summary {...summary} class={[summary?.class, "collapse-title"]}>
		{@render title()}
	</summary>
	<div class="collapse-content">
		{@render children?.()}
	</div>
</details>
