<script lang="ts" module>
	import type {HTMLAttributes} from "svelte/elements";

	export interface Props extends HTMLAttributes<HTMLDivElement> {}
</script>

<script lang="ts">
	const {class: customClass, children, ...props}: Props = $props();
</script>

<div {...props} class={[customClass, "hover-3d"]}>
	{@render children?.()}
	<!-- 8 empty divs are required by daisyUI for the 3D effect -->
	{#each {length: 8}, i (i)}
		<div></div>
	{/each}
</div>
