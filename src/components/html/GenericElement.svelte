<script lang="ts" module>
	import type {Snippet} from "svelte";
	import type {HTMLAttributes} from "svelte/elements";
	import type {ElementProps, ElementTag, ElementTransition} from "@juvofy/lib/utils/ElementProps";

	export type Props<TElement extends ElementTag> = ElementProps<TElement> & {tag: TElement};
</script>

<script lang="ts" generics="Tag extends ElementTag">
	let {tag, element = $bindable(), children, transition, in: inProp, out, ...rest}: Props<Tag> = $props();

	const inFn = $derived(inProp ?? transition);
	const outFn = $derived(out ?? transition);
	// oxlint-disable-next-line typescript/no-explicit-any
	const attrs = $derived<any>(rest);
</script>

<!-- Svelte directives can't be conditional, so each combination gets its own branch. -->
{#if inFn && outFn}
	<svelte:element this={tag} bind:this={element} {...attrs} in:inFn out:outFn>
		{@render children?.()}
	</svelte:element>
{:else if inFn}
	<svelte:element this={tag} bind:this={element} {...attrs} in:inFn>
		{@render children?.()}
	</svelte:element>
{:else if outFn}
	<svelte:element this={tag} bind:this={element} {...attrs} out:outFn>
		{@render children?.()}
	</svelte:element>
{:else}
	<svelte:element this={tag} bind:this={element} {...attrs}>
		{@render children?.()}
	</svelte:element>
{/if}
