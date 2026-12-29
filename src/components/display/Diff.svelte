<script lang="ts" module>
	import type {Snippet} from "svelte";
	import type {HTMLAttributes} from "svelte/elements";

	export interface Props extends HTMLAttributes<HTMLElement> {
		children?: never;
		before: Snippet;
		after: Snippet;
	}
</script>

<script lang="ts">
	const {before, after, class: customClass, ...props}: Props = $props();
</script>

<!-- tabindex is required by daisyUI so the diff can be focused and resized by keyboard -->
<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
<figure tabindex="0" {...props} class={[customClass, "diff"]}>
	<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
	<div class="diff-item-1" role="img" tabindex="0">
		{@render before()}
	</div>
	<div class="diff-item-2" role="img">
		{@render after()}
	</div>
	<div class="diff-resizer"></div>
</figure>
