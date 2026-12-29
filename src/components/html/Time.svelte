<script lang="ts" module>
	import type {ElementProps} from "@juvofy/lib/utils/ElementProps";

	type Value =
		| {instant: Temporal.Instant; plainDate?: undefined; plainTime?: undefined}
		| {instant?: undefined; plainDate: Temporal.PlainDate; plainTime?: undefined}
		| {instant?: undefined; plainDate?: undefined; plainTime: Temporal.PlainTime};

	export type Props = Value & Omit<ElementProps<"time">, "datetime" | "children">;

	const dateOptions = {day: "numeric", month: "numeric", year: "numeric"} as const;
	const timeOptions = {hour: "numeric", minute: "numeric"} as const;
</script>

<script lang="ts">
	import {getLocale} from "@juvofy/lib/App.svelte";
	import assert from "@juvofy/lib/utils/assert";
	import GenericElement from "./GenericElement.svelte";

	let {instant, plainDate, plainTime, element = $bindable(), ...props}: Props = $props();

	const value = $derived.by(() => {
		const value = instant ?? plainDate ?? plainTime;
		assert(value, "At least one of `instant`, `plainDate`, or `plainTime` must be set");
		return value;
	});
	const options = $derived.by(() => {
		if (instant) {
			return {...dateOptions, ...timeOptions};
		}
		if (plainDate) {
			return dateOptions;
		}
		return timeOptions;
	});
</script>

<GenericElement tag="time" bind:element {...props} datetime={value.toString()}>
	{const locale = $derived.by(getLocale())}
	{new Intl.DateTimeFormat(locale, options).format(value)}
</GenericElement>
