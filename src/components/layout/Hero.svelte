<script lang="ts" module>
	import type {HTMLAttributes} from "svelte/elements";

	export interface Props extends HTMLAttributes<HTMLDivElement> {
		/** Background image URL. */
		image?: string;
		/** Darkens the background with an overlay. */
		overlay?: boolean;
		/** Props for the inner `.hero-content` div. */
		content?: HTMLAttributes<HTMLDivElement>;
	}
</script>

<script lang="ts">
	const {image, overlay, content = {}, class: customClass, children, ...props}: Props = $props();
</script>

<div {...props} class={[customClass, "hero"]} style:background-image={image && `url(${image})`}>
	{#if overlay}
		<div class="hero-overlay"></div>
	{/if}
	<div {...content} class={[content.class, "hero-content"]}>
		{@render children?.()}
	</div>
</div>
