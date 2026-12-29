<script lang="ts" module>
	import type {HTMLAttributes} from "svelte/elements";

	export interface Props extends HTMLAttributes<HTMLDivElement> {
		/** Animate the text color instead of the background. */
		text?: boolean;
	}
</script>

<script lang="ts">
	const {text, children, class: customClass, ...props}: Props = $props();
</script>

<div {...props} class={[customClass, "skeleton", text && "skeleton-text"]}>
	{@render children?.()}
</div>
