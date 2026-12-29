<script lang="ts" module>
	import type {Snippet} from "svelte";
	import type {HTMLLabelAttributes} from "svelte/elements";
	import {tw} from "@juvofy/lib/utils/tw";

	const effects = tw.prefixed("swap-rotate", "swap-flip");

	export interface Props extends HTMLLabelAttributes {
		children?: never;
		/** Whether the "on" content is shown. */
		active?: boolean;
		/** Whether the "indeterminate" content is shown (checkbox indeterminate state). */
		undetermined?: boolean;
		on: Snippet;
		off: Snippet;
		indeterminate?: Snippet;
		effect?: tw.InferPrefixed<typeof effects>;
	}
</script>

<script lang="ts">
	let {
		active = $bindable(false),
		undetermined = $bindable(false),
		on,
		off,
		indeterminate,
		effect,
		class: customClass,
		...props
	}: Props = $props();
</script>

<label {...props} class={[customClass, "swap", effects(effect)]}>
	<input type="checkbox" bind:checked={active} bind:indeterminate={undetermined} />
	<div class="swap-on">{@render on()}</div>
	<div class="swap-off">{@render off()}</div>
	{#if indeterminate}
		<div class="swap-indeterminate">{@render indeterminate()}</div>
	{/if}
</label>
