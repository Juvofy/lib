<script lang="ts" module>
	import type {Snippet} from "svelte";
	import type {HTMLAnchorAttributes, HTMLButtonAttributes} from "svelte/elements";
	import type {ElementProps, ElementTag} from "@juvofy/lib/utils/ElementProps";
	import {tw} from "@juvofy/lib/utils/tw";

	const variants = tw.prefixed(
		"btn-primary",
		"btn-secondary",
		"btn-warning",
		"btn-success",
		"btn-accent",
		"btn-info",
		"btn-neutral",
		"btn-error",
	);

	const sizes = tw.prefixed("btn-xs", "btn-sm", "btn-md", "btn-lg", "btn-xl");
	const decorations = tw.prefixed("btn-outline", "btn-dash", "btn-soft", "btn-ghost", "btn-link");
	const shapes = tw.prefixed("btn-wide", "btn-block", "btn-square", "btn-circle");

	type CustomTag = Exclude<ElementTag, "a" | "button">;

	/** Any other element, rendered through GenericElement. */
	type CustomElementProps = {
		[TTag in CustomTag]: ElementProps<TTag> & {tag: TTag};
	}[CustomTag];

	export type Props = (
		| HTMLButtonAttributes
		| (HTMLAnchorAttributes & {type: "link"})
		| CustomElementProps
	) & {
		children: Snippet;
		variant?: tw.InferPrefixed<typeof variants>;
		size?: tw.InferPrefixed<typeof sizes>;
		decoration?: tw.InferPrefixed<typeof decorations>;
		shape?: tw.InferPrefixed<typeof shapes>;
		/** Forces the active (pressed) look. */
		active?: boolean;
	};
</script>

<script lang="ts">
	import GenericElement from "../html/GenericElement.svelte";

	const {
		variant,
		size,
		decoration,
		shape,
		active,
		class: customClass,
		children,
		...props
	}: Props = $props();

	const classes = $derived([
		"btn",
		variants(variant),
		sizes(size),
		decorations(decoration),
		shapes(shape),
		active && "btn-active",
		customClass,
	]);
</script>

{#if "tag" in props && props.tag}
	<GenericElement {...props} class={classes}>
		{@render children()}
	</GenericElement>
{:else if props.type === "link"}
	{const {type: _, ...anchorProps} = $derived(props)}
	<a {...anchorProps} class={classes}>
		{@render children()}
	</a>
{:else}
	<button type="button" {...props} class={classes}>
		{@render children()}
	</button>
{/if}
