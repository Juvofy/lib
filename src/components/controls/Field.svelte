<script lang="ts" module>
	import tel from "@material-symbols/svg-400/rounded/call.svg?icon";
	import password from "@material-symbols/svg-400/rounded/key_vertical.svg?icon";
	import url from "@material-symbols/svg-400/rounded/link_2.svg?icon";
	import email from "@material-symbols/svg-400/rounded/mail.svg?icon";
	import search from "@material-symbols/svg-400/rounded/search.svg?icon";
	import type {EventHandler, HTMLAttributes, HTMLInputAttributes} from "svelte/elements";
	import {assert} from "@juvofy/lib/utils/assert";
	import {event} from "@juvofy/lib/utils/event";
	import {tw} from "@juvofy/lib/utils/tw";
	import type {IconComponent} from "../IconComponent";

	export type InputType = "email" | "password" | "search" | "tel" | "text" | "url";

	const typeToSymbolMap: Record<InputType, IconComponent | null> = {
		email,
		search,
		password,
		tel,
		url,
		text: null,
	};

	const sizes = tw.prefixed("input-xs", "input-sm", "input-md", "input-lg", "input-xl");

	export interface Props extends HTMLAttributes<HTMLInputElement> {
		value?: string;
		size?: tw.InferPrefixed<typeof sizes>;
		/** The `<input>` element, e.g. to focus it. */
		input?: HTMLInputElement;
		/** Render the validator hint and wrapper `<div>`; `false` renders just the label (e.g. as `join-item`). Default `true`. */
		hint?: boolean;
		type?: InputType;
		disabled?: boolean;
		minlength?: number;
		maxlength?: number;
		name?: string;
		pattern?: string | RegExp;
		placeholder?: string;
		readonly?: boolean;
		required?: boolean;
		validationMessage?: string;
	}

	const typeToInputMode: Record<InputType, Extract<HTMLInputAttributes["inputmode"], string>> = {
		email: "email",
		password: "text",
		search: "search",
		tel: "tel",
		url: "url",
		text: "text",
	};
</script>

<script lang="ts">
	const componentId = $props.id();
	let {
		type = "text",
		pattern,
		id = componentId,
		class: customClass,
		value = $bindable(),
		validationMessage = $bindable(),
		input = $bindable(),
		size,
		hint = true,
		children,
		...props
	}: Props = $props();

	const onvalidate: EventHandler<Event, HTMLInputElement> = event => {
		event.preventDefault();
		validationMessage = event.currentTarget.validationMessage || undefined;
	};

	const onchange: EventHandler<Event, HTMLInputElement> = event => {
		event.currentTarget.checkValidity();
		validationMessage = event.currentTarget.validationMessage || undefined;
	};

	const SymbolIcon = $derived(typeToSymbolMap[type]);
	const errorId = $derived(`error-${id}`);
	const patternToUse = $derived.by(() => {
		if (!pattern && type === "tel") {
			return "(\\+\\d{1,3})?([0-9]|[- ]){7,15}";
		}
		if (pattern instanceof RegExp) {
			const source = pattern.source;
			assert(source.startsWith("^"), `Pattern must start with "^": ${source}`);
			assert(source.endsWith("$"), `Pattern must end with "$": ${source}`);
			assert(pattern.flags.includes("v"), `Pattern must include "v" flag: ${source}`);
			return source;
		}
		return pattern;
	});
</script>

{#snippet field()}
	<label for={id} class={["input validator", sizes(size), customClass]}>
		{#if SymbolIcon}
			<SymbolIcon class="h-[1em] fill-current" />
		{/if}
		<input
			aria-invalid={validationMessage !== undefined}
			aria-errormessage={hint ? errorId : undefined}
			{...props}
			bind:this={input}
			inputmode={typeToInputMode[type]}
			{type}
			{id}
			pattern={patternToUse}
			{@attach event("invalid", onvalidate)}
			{@attach event("change", onchange)}
		/>
		{@render children?.()}
	</label>
{/snippet}

{#if hint}
	<div>
		{@render field()}
		<div class="validator-hint" id={errorId}>
			{validationMessage}
		</div>
	</div>
{:else}
	{@render field()}
{/if}
