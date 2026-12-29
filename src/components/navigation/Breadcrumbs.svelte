<script lang="ts" module>
	import type {HTMLAttributes} from "svelte/elements";

	export interface BreadcrumbItem {
		label: string;
		href?: string;
	}

	export interface Props extends HTMLAttributes<HTMLElement> {
		/** Rendered as `<li>` entries; use `children` (`<li>` elements) for custom markup. */
		items?: BreadcrumbItem[];
	}
</script>

<script lang="ts">
	const {items = [], class: customClass, children, ...props}: Props = $props();
</script>

<nav {...props} class={[customClass, "breadcrumbs"]}>
	<ul>
		{#each items as item, index (index)}
			<li>
				{#if item.href}
					<a href={item.href}>{item.label}</a>
				{:else}
					<span aria-current={index === items.length - 1 ? "page" : undefined}>{item.label}</span>
				{/if}
			</li>
		{/each}
		{@render children?.()}
	</ul>
</nav>
