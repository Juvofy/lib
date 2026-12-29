<script lang="ts" module>
	import type {HTMLInputAttributes} from "svelte/elements";
	import {tw} from "@juvofy/lib/utils/tw";

	const kinds = tw.map({toggle: "toggle", checkbox: "checkbox", radio: "radio"});

	export interface Props extends Omit<HTMLInputAttributes, "type" | "size"> {
		/** Name of the daisyUI theme applied while the input is checked. */
		value: string;
		checked?: boolean;
		kind?: keyof typeof kinds;
	}
</script>

<script lang="ts">
	let {
		value,
		checked = $bindable(false),
		kind = "toggle",
		class: customClass,
		onchange,
		...props
	}: Props = $props();
</script>

<input
	{...props}
	type={kind === "radio" ? "radio" : "checkbox"}
	{value}
	{checked}
	onchange={event => {
		checked = event.currentTarget.checked;
		onchange?.(event);
	}}
	class={[customClass, "theme-controller", kinds[kind]]}
/>
