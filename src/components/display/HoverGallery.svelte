<script lang="ts" module>
	import type {HTMLAttributes} from "svelte/elements";

	export interface Props extends HTMLAttributes<HTMLElement> {
		/** Up to 10 images. Alternatively pass `<img>` elements as children. */
		images?: {src: string; alt?: string}[];
	}
</script>

<script lang="ts">
	const {images, class: customClass, children, ...props}: Props = $props();
</script>

<figure {...props} class={[customClass, "hover-gallery"]}>
	{#if images}
		{#each images as image, i (i)}
			<img src={image.src} alt={image.alt ?? ""} />
		{/each}
	{:else}
		{@render children?.()}
	{/if}
</figure>
