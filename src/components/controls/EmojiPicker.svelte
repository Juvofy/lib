<script lang="ts" module>
	import type {I18n, SkinTone} from "emoji-picker-element/shared";
	import type {Attachment} from "svelte/attachments";
	import type {HTMLInputAttributes} from "svelte/elements";
	import {getLocale} from "@juvofy/lib/App.svelte";
	import {emojiData} from "./emoji/index";

	type Locale = keyof typeof emojiData;

	// Picker UI translations shipped by emoji-picker-element; other languages get the English UI.
	const translations: Partial<Record<Locale, () => Promise<{default: I18n}>>> = {
		ar: () => import("emoji-picker-element/i18n/ar.js"),
		de: () => import("emoji-picker-element/i18n/de.js"),
		es: () => import("emoji-picker-element/i18n/es.js"),
		fa: () => import("emoji-picker-element/i18n/fa.js"),
		fr: () => import("emoji-picker-element/i18n/fr.js"),
		hi: () => import("emoji-picker-element/i18n/hi.js"),
		hu: () => import("emoji-picker-element/i18n/hu.js"),
		id: () => import("emoji-picker-element/i18n/id.js"),
		it: () => import("emoji-picker-element/i18n/it.js"),
		ja: () => import("emoji-picker-element/i18n/ja.js"),
		ms: () => import("emoji-picker-element/i18n/ms_MY.js"),
		nl: () => import("emoji-picker-element/i18n/nl.js"),
		pl: () => import("emoji-picker-element/i18n/pl.js"),
		pt: () => import("emoji-picker-element/i18n/pt_BR.js"),
		ru: () => import("emoji-picker-element/i18n/ru_RU.js"),
		tr: () => import("emoji-picker-element/i18n/tr.js"),
		vi: () => import("emoji-picker-element/i18n/vi.js"),
		zh: () => import("emoji-picker-element/i18n/zh_CN.js"),
	};

	/** Picks the data locale for a BCP 47 tag: `zh-Hant-TW` -> `zh-hant`, `cs-CZ` -> `cs`, unknown -> `en`. */
	function resolveLocale(tag: string): Locale {
		const parts = tag.toLowerCase().split("-");
		for (let length = parts.length; length > 0; length--) {
			const candidate = parts.slice(0, length).join("-");
			if (Object.hasOwn(emojiData, candidate)) {
				return candidate as Locale;
			}
		}
		return "en";
	}

	// The picker fetches its data from a URL. A Blob URL keeps the data in a lazy JS chunk, because `?url`
	// on a JSON file breaks Vite's dependency pre-bundling in consumer apps.
	const dataSources = new Map<Locale, Promise<[string, I18n]>>();
	function load(locale: Locale): Promise<[string, I18n]> {
		let source = dataSources.get(locale);
		if (!source) {
			source = Promise.all([
				emojiData[locale](),
				(translations[locale] ?? (() => import("emoji-picker-element/i18n/en.js")))(),
			]).then(([data, i18n]) => {
				// The emoji itself (and its skin-tone variants) is searchable too, e.g. "🥳" finds 🥳.
				// shortcut: the picker drops one-character search tokens, so BMP emoji without U+FE0F (✨, ⚡) still find nothing.
				const searchable = data.default.map(item => ({
					...item,
					tags: [...item.tags, item.emoji, ...(item.skins ?? []).map(skin => skin.emoji)],
				}));
				return [
					URL.createObjectURL(new Blob([JSON.stringify(searchable)], {type: "application/json"})),
					i18n.default,
				];
			});
			source.catch(() => dataSources.delete(locale));
			dataSources.set(locale, source);
		}
		return source;
	}

	export interface Props extends Omit<HTMLInputAttributes, "type" | "value"> {
		/** The picked emoji. */
		value?: string;
		/** Emoji shown (dimmed) while nothing is picked. */
		placeholder?: string;
		/** Close the picker after an emoji is picked. */
		closeOnSelect?: boolean;
		onemojiselect?(this: void, unicode: string, skinTone: SkinTone): void;
	}
</script>

<script lang="ts">
	const componentId = $props.id();
	const locale = $derived.by(getLocale());

	let {
		value = $bindable(),
		placeholder = "🙂",
		closeOnSelect = true,
		onemojiselect,
		id = componentId,
		class: customClass,
		...rest
	}: Props = $props();

	let popover = $state<HTMLDivElement>();
	// The picker downloads its emoji data, so it is created on the first open only.
	let opened = $state(false);

	const picker: Attachment<HTMLDivElement> = container => {
		const lang = resolveLocale(locale);
		let cancelled = false;

		Promise.all([import("emoji-picker-element"), load(lang)]).then(
			([{Picker}, [dataSource, i18n]]) => {
				if (cancelled) {
					return;
				}
				const element = new Picker({locale: lang, dataSource, i18n});
				element.addEventListener("emoji-click", ({detail}) => {
					if (!detail.unicode) {
						return;
					}
					value = detail.unicode;
					onemojiselect?.(detail.unicode, detail.skinTone);
					if (closeOnSelect) {
						popover?.hidePopover();
					}
				});
				container.replaceChildren(element);
			},
			error => {
				// A failed chunk load (offline, stale deploy) closes the picker; the next open retries.
				reportError(error);
				popover?.hidePopover();
				opened = false;
			},
		);

		return () => {
			cancelled = true;
			container.replaceChildren();
		};
	};
</script>

<input
	{...rest}
	{id}
	type="button"
	value={value || placeholder}
	{@attach button => {
		// `popovertarget` is missing from Svelte's <input> typings; the DOM property does the same.
		button.popoverTargetElement = popover ?? null;
	}}
	class={[
		"input input-border w-(--size) cursor-pointer px-0 text-center text-xl",
		!value && "opacity-50",
		customClass,
	]}
	style:anchor-name="--{componentId}"
/>

<div
	bind:this={popover}
	popover
	id="popover-{id}"
	class="dropdown emoji-picker bg-base-100 rounded-box shadow-lg"
	style:position-anchor="--{componentId}"
	ontoggle={event => {
		if (event.newState === "open") {
			opened = true;
		}
	}}
>
	{#if opened}
		<div class="flex h-100 w-88 items-center justify-center" {@attach picker}>
			<span class="loading loading-spinner"></span>
		</div>
	{/if}
</div>

<style>
	.emoji-picker :global(emoji-picker) {
		width: 100%;
		height: 100%;
		color-scheme: inherit;
		--background: var(--color-base-100);
		--border-size: 0;
		--border-radius: var(--radius-box);
		--button-hover-background: color-mix(in oklab, var(--color-base-content) 10%, transparent);
		--button-active-background: color-mix(in oklab, var(--color-base-content) 20%, transparent);
		--category-font-color: color-mix(in oklab, var(--color-base-content) 60%, transparent);
		--indicator-color: var(--color-primary);
		--input-border-color: color-mix(in oklab, var(--color-base-content) 20%, transparent);
		--input-border-radius: var(--radius-field);
		--input-font-color: var(--color-base-content);
		--input-placeholder-color: color-mix(in oklab, var(--color-base-content) 50%, transparent);
		--input-font-size: 0.875rem;
		--input-padding: 0.5rem 0.75rem;
		--outline-color: var(--color-primary);
		--skintone-border-radius: var(--radius-selector);
	}
</style>
