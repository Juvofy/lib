<script lang="ts" module>
	import type {HTMLAttributes} from "svelte/elements";

	export interface Props extends HTMLAttributes<HTMLDivElement> {}
</script>

<script lang="ts">
	const {class: customClass, children, ...props}: Props = $props();
</script>

<div {...props} class={[customClass, "carousel-item"]}>
	{@render children?.()}
</div>
