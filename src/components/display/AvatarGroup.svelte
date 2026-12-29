<script lang="ts" module>
	import type {HTMLAttributes} from "svelte/elements";

	export interface Props extends HTMLAttributes<HTMLDivElement> {}
</script>

<script lang="ts">
	const {class: customClass, children, ...props}: Props = $props();
</script>

<div {...props} class={[customClass, "avatar-group", "-space-x-6"]}>
	{@render children?.()}
</div>
