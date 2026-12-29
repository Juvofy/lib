<script lang="ts" module>
	import type {Snippet} from "svelte";
	import type {HTMLAnchorAttributes, HTMLAttributes, HTMLLiAttributes} from "svelte/elements";

	export interface Props extends HTMLLiAttributes {
		/** Renders the item as a link; otherwise it is a button. */
		href?: string;
		active?: boolean;
		disabled?: boolean;
		focus?: boolean;
		/** Nested items (`MenuItem`s), shown in a collapsible `<details>`. */
		submenu?: Snippet;
		/** Whether the submenu is expanded. */
		open?: boolean;
		/** Attributes for the inner `<a>`, `<button>` or `<summary>`. */
		inner?: HTMLAttributes<HTMLElement> & Pick<HTMLAnchorAttributes, "target" | "rel" | "download">;
	}
</script>

<script lang="ts">
	let {
		href,
		active,
		disabled,
		focus,
		submenu,
		open = $bindable(false),
		inner,
		class: customClass,
		children,
		...props
	}: Props = $props();

	const itemClass = $derived([inner?.class, active && "menu-active", focus && "menu-focus"]);
</script>

<li {...props} class={[customClass, disabled && "menu-disabled"]}>
	{#if submenu}
		<details bind:open>
			<summary {...inner} class={itemClass}>{@render children?.()}</summary>
			<ul>
				{@render submenu()}
			</ul>
		</details>
	{:else if href}
		<a
			{...inner}
			href={disabled ? undefined : href}
			aria-disabled={disabled}
			aria-current={active ? "page" : undefined}
			class={itemClass}
		>
			{@render children?.()}
		</a>
	{:else}
		<button type="button" {...inner} {disabled} class={itemClass}>
			{@render children?.()}
		</button>
	{/if}
</li>
