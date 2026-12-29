<script lang="ts" module>
	import type {HTMLTextareaAttributes} from "svelte/elements";
	import {tw} from "@juvofy/lib/utils/tw";

	const variants = tw.prefixed(
		"textarea-primary",
		"textarea-secondary",
		"textarea-warning",
		"textarea-success",
		"textarea-accent",
		"textarea-info",
		"textarea-neutral",
		"textarea-error",
	);
	const sizes = tw.prefixed("textarea-xs", "textarea-sm", "textarea-md", "textarea-lg", "textarea-xl");
	const decorations = tw.map({ghost: "textarea-ghost"});

	export interface Props extends HTMLTextareaAttributes {
		variant?: tw.InferPrefixed<typeof variants>;
		size?: tw.InferPrefixed<typeof sizes>;
		decoration?: keyof typeof decorations;
	}
</script>

<script lang="ts">
	let {value = $bindable(), variant, size, decoration, class: customClass, ...props}: Props = $props();
</script>

<textarea
	{...props}
	bind:value
	class={[customClass, "textarea", variants(variant), sizes(size), decoration && decorations[decoration]]}
></textarea>
