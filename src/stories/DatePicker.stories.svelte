<script module>
	import {defineMeta} from "@storybook/addon-svelte-csf";
	import DatePicker from "@juvofy/lib/components/controls/DatePicker.svelte";
	import App from "../App.svelte";

	const {Story} = defineMeta({
		title: "Controls/DatePicker",
		argTypes: {
			type: {
				control: "radio",
				options: ["date", "range"],
			},
		},
	});
</script>

<script lang="ts">
	let bookingDate = $state<string>();
	let birthday = $state<string>();
</script>

<Story name="Date" asChild>
	<App lang="en">
		<DatePicker type="date" />
	</App>
</Story>

<Story name="Bound date" asChild>
	<App lang="en">
		<DatePicker type="date" bind:value={birthday} />
		<span>Birthday: {birthday ?? "not set"}</span>
	</App>
</Story>

<Story name="Preset value" asChild>
	<App lang="en">
		<DatePicker type="date" value="2025-06-15" />
	</App>
</Story>

<Story name="Range" asChild>
	<App lang="en">
		<span>Book a flight</span>
		<DatePicker type="range" bind:value={bookingDate} />
		<span>
			{#if !bookingDate}
				You have no flights booked
			{:else}
				You have booked a flight on {bookingDate}
			{/if}
		</span>
	</App>
</Story>

<Story
	name="Interactive"
	parameters={{docs: {disable: true}, controls: {disable: false}}}
	args={{type: "date"}}
>
	{#snippet template(args)}
		<App lang="en">
			<DatePicker type={args.type} />
		</App>
	{/snippet}
</Story>
