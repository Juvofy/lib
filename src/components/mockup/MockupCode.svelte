<script lang="ts" module>
	import type {ClassValue, HTMLAttributes} from "svelte/elements";

	export type Line = string | {text: string; prefix?: string; class?: ClassValue};

	export interface Props extends HTMLAttributes<HTMLDivElement> {
		/** Lines of code; objects add a `data-prefix` (e.g. `$`, `>`, `1`) and classes. */
		lines: Line[];
		children?: never;
	}
</script>

<script lang="ts">
	const {lines, class: customClass, ...props}: Props = $props();
</script>

<div {...props} class={[customClass, "mockup-code"]}>
	{#each lines as line, i (i)}
		{#if typeof line === "string"}
			<pre><code>{line}</code></pre>
		{:else}
			<pre data-prefix={line.prefix} class={line.class}><code>{line.text}</code></pre>
		{/if}
	{/each}
</div>
