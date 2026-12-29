<script lang="ts" module>
	import type {HTMLInputAttributes} from "svelte/elements";
	import {tw} from "@juvofy/lib/utils/tw";

	const variants = tw.prefixed(
		"file-input-primary",
		"file-input-secondary",
		"file-input-warning",
		"file-input-success",
		"file-input-accent",
		"file-input-info",
		"file-input-neutral",
		"file-input-error",
	);
	const sizes = tw.prefixed(
		"file-input-xs",
		"file-input-sm",
		"file-input-md",
		"file-input-lg",
		"file-input-xl",
	);
	const decorations = tw.map({ghost: "file-input-ghost"});

	export interface Props extends Omit<HTMLInputAttributes, "size" | "type" | "value"> {
		variant?: tw.InferPrefixed<typeof variants>;
		size?: tw.InferPrefixed<typeof sizes>;
		decoration?: keyof typeof decorations;
	}
</script>

<script lang="ts">
	let {files = $bindable(), variant, size, decoration, class: customClass, ...props}: Props = $props();
</script>

<input
	{...props}
	type="file"
	bind:files
	class={[
		customClass,
		"file-input",
		variants(variant),
		sizes(size),
		decoration && decorations[decoration],
	]}
/>
