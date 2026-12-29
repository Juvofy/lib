<script module>
	import {defineMeta} from "@storybook/addon-svelte-csf";
	import Calendar from "@juvofy/lib/components/controls/Calendar.svelte";
	import App from "../App.svelte";

	const {Story} = defineMeta({
		title: "Controls/Calendar",
		argTypes: {
			type: {control: "radio", options: ["date", "range"]},
			months: {control: "number"},
		},
	});
</script>

<script lang="ts">
	let selected = $state<string>("");
</script>

<Story name="Date" asChild>
	<App lang="en">
		<Calendar type="date" class="bg-base-100 border-base-300 rounded-box border shadow-lg" />
	</App>
</Story>

<Story name="Range over two months" asChild>
	<App lang="en">
		<Calendar
			type="range"
			months={2}
			class="bg-base-100 border-base-300 rounded-box border shadow-lg"
		/>
	</App>
</Story>

<Story name="Bound value" asChild>
	<App lang="en">
		<div class="flex flex-col gap-2">
			<Calendar
				type="date"
				bind:value={selected}
				class="bg-base-100 border-base-300 rounded-box border shadow-lg"
			/>
			<span>Selected: {selected || "nothing"}</span>
		</div>
	</App>
</Story>

<Story name="Min and max" asChild>
	<App lang="en">
		<Calendar
			type="date"
			value="2025-06-15"
			min="2025-06-05"
			max="2025-06-25"
			class="bg-base-100 border-base-300 rounded-box border shadow-lg"
		/>
	</App>
</Story>

<Story name="Week starts on Monday" asChild>
	<App lang="en">
		<Calendar
			type="date"
			firstDayOfWeek={1}
			showOutsideDays
			class="bg-base-100 border-base-300 rounded-box border shadow-lg"
		/>
	</App>
</Story>

<Story
	name="Interactive"
	parameters={{docs: {disable: true}, controls: {disable: false}}}
	args={{type: "date", months: 1}}
>
	{#snippet template(args)}
		<App lang="en">
			<Calendar type={args.type} months={args.months} class="bg-base-100 rounded-box shadow-lg" />
		</App>
	{/snippet}
</Story>
