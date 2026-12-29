<script lang="ts" module>
	import type {HTMLAttributes} from "svelte/elements";

	export interface Props extends HTMLAttributes<HTMLDivElement> {
		/** Text shown in the address bar. */
		url?: string;
	}
</script>

<script lang="ts">
	const {url, class: customClass, children, ...props}: Props = $props();
</script>

<div {...props} class={[customClass, "mockup-browser"]}>
	<div class="mockup-browser-toolbar">
		<div class="input">{url}</div>
	</div>
	{@render children?.()}
</div>
