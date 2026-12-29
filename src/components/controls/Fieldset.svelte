<script lang="ts" module>
	import type {Snippet} from "svelte";
	import type {HTMLFieldsetAttributes} from "svelte/elements";

	export interface Props extends HTMLFieldsetAttributes {
		legend?: string | Snippet;
		/** Helper text rendered under the content. */
		hint?: string;
	}
</script>

<script lang="ts">
	const {legend, hint, class: customClass, children, ...props}: Props = $props();
</script>

<fieldset {...props} class={[customClass, "fieldset"]}>
	{#if legend}
		<legend class="fieldset-legend">
			{#if typeof legend === "string"}
				{legend}
			{:else}
				{@render legend()}
			{/if}
		</legend>
	{/if}
	{@render children?.()}
	{#if hint}
		<p class="label">{hint}</p>
	{/if}
</fieldset>
