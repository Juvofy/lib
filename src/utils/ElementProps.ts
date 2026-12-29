import type {SvelteHTMLElements} from "svelte/elements";
import type {TransitionConfig} from "svelte/transition";

export type ElementTransition = (this: void, element: HTMLElement) => TransitionConfig;

export type ElementTag = keyof HTMLElementTagNameMap & keyof SvelteHTMLElements;

/** Svelte's own attributes of the component's root element, plus the directives Svelte cannot forward through spread props. */
export type ElementProps<Tag extends ElementTag> = SvelteHTMLElements[Tag] & {
	/** The root DOM element (bindable). */
	element?: HTMLElementTagNameMap[Tag];
	/** Used as both {@link in} and {@link out} unless they are set. */
	transition?: ElementTransition;
	in?: ElementTransition;
	out?: ElementTransition;
};
