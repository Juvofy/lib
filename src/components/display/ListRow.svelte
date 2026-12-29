<script lang="ts" module>
	import type {HTMLLiAttributes} from "svelte/elements";

	export interface Props extends HTMLLiAttributes {}
</script>

<script lang="ts">
	const {class: customClass, children, ...props}: Props = $props();
</script>

<li {...props} class={[customClass, "list-row"]}>
	{@render children?.()}
</li>
