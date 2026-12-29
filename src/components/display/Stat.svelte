<script lang="ts" module>
	import type {Snippet} from "svelte";
	import type {HTMLAttributes} from "svelte/elements";

	type Content = Snippet | string;

	export interface Props extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
		title?: Content;
		value?: Content;
		desc?: Content;
		figure?: Content;
		actions?: Content;
		centered?: boolean;
	}
</script>

<script lang="ts">
	const {
		title,
		value,
		desc,
		figure,
		actions,
		centered,
		class: customClass,
		children,
		...props
	}: Props = $props();
</script>

{#snippet part(content: Content | undefined, className: string)}
	{#if content}
		<div class={className}>
			{#if typeof content === "string"}{content}{:else}{@render content()}{/if}
		</div>
	{/if}
{/snippet}

<div {...props} class={[customClass, "stat", centered && "place-items-center"]}>
	{@render part(figure, "stat-figure")}
	{@render part(title, "stat-title")}
	{@render part(value, "stat-value")}
	{@render part(desc, "stat-desc")}
	{@render part(actions, "stat-actions")}
	{@render children?.()}
</div>
