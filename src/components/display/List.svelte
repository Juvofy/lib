<script lang="ts" module>
	import type {HTMLAttributes} from "svelte/elements";

	export interface Props extends HTMLAttributes<HTMLUListElement> {}
</script>

<script lang="ts">
	const {class: customClass, children, ...props}: Props = $props();
</script>

<ul {...props} class={[customClass, "list"]}>
	{@render children?.()}
</ul>
