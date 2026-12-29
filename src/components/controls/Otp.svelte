<script lang="ts" module>
	import type {HTMLInputAttributes} from "svelte/elements";
	import {tw} from "@juvofy/lib/utils/tw";

	const variants = tw.prefixed(
		"otp-primary",
		"otp-secondary",
		"otp-warning",
		"otp-success",
		"otp-accent",
		"otp-info",
		"otp-neutral",
		"otp-error",
	);
	const sizes = tw.prefixed("otp-xs", "otp-sm", "otp-md", "otp-lg", "otp-xl");

	/** Attributes are forwarded to the inner `<input>`; `class` goes to the wrapping `<label class="otp">`. */
	export interface Props extends Omit<HTMLInputAttributes, "size" | "type" | "value"> {
		value?: string;
		/** Number of digits. */
		length?: number;
		variant?: tw.InferPrefixed<typeof variants>;
		size?: tw.InferPrefixed<typeof sizes>;
		/** Connect the character boxes together. */
		joined?: boolean;
	}
</script>

<script lang="ts">
	let {
		value = $bindable(""),
		length = 6,
		variant,
		size,
		joined,
		class: customClass,
		...props
	}: Props = $props();
</script>

<label class={[customClass, "otp", variants(variant), sizes(size), joined && "otp-joined"]}>
	{#each {length}, i (i)}
		<span></span>
	{/each}
	<input
		autocomplete="one-time-code"
		inputmode="numeric"
		pattern={`[0-9]{${length}}`}
		{...props}
		type="text"
		maxlength={length}
		bind:value
	/>
</label>
