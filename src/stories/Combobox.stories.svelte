<script module>
	import {defineMeta} from "@storybook/addon-svelte-csf";
	import Combobox from "@juvofy/lib/components/controls/Combobox.svelte";
	import App from "../App.svelte";

	const {Story} = defineMeta({
		title: "Controls/Combobox",
		argTypes: {
			variant: {
				control: "select",
				options: [
					"primary",
					"secondary",
					"warning",
					"success",
					"accent",
					"info",
					"neutral",
					"error",
				],
			},
			placeholder: {control: "text"},
			searchLabel: {control: "text"},
			nothingFoundLabel: {control: "text"},
		},
	});
</script>

<script lang="ts">
	let picked = $state<string[]>(["Banana"]);
</script>

<Story name="Basic" asChild>
	<App lang="en">
		<Combobox options={["Option 1", "Option 2", "Option 3"]} />
	</App>
</Story>

<Story name="Colors" asChild>
	<App lang="en">
		<div class="flex flex-col gap-2">
			<Combobox variant="primary" value={["Apple"]} options={["Apple", "Banana", "Cherry"]} />
			<Combobox variant="secondary" value={["Apple"]} options={["Apple", "Banana", "Cherry"]} />
			<Combobox variant="accent" value={["Apple"]} options={["Apple", "Banana", "Cherry"]} />
			<Combobox variant="success" value={["Apple"]} options={["Apple", "Banana", "Cherry"]} />
			<Combobox variant="error" value={["Apple"]} options={["Apple", "Banana", "Cherry"]} />
		</div>
	</App>
</Story>

<Story name="Preselected and bound" asChild>
	<App lang="en">
		<Combobox options={["Apple", "Banana", "Cherry", "Date"]} bind:value={picked} />
		<span>Selected: {picked.join(", ") || "nothing"}</span>
	</App>
</Story>

<Story name="Custom labels" asChild>
	<App lang="en">
		<Combobox
			options={["Prague", "Brno", "Ostrava"]}
			searchLabel="Find a city..."
			nothingFoundLabel="No such city"
		/>
	</App>
</Story>

<Story name="Many Options" asChild>
	<App lang="en">
		<Combobox
			options={[
				"Apple",
				"Banana",
				"Cherry",
				"Date",
				"Elderberry",
				"Figs",
				"Grape",
				"Honeydew",
				"Iceberg Lettuce",
				"Jackfruit",
				"Kiwi",
				"Lemon",
				"Mango",
				"Nut",
				"Orange",
				"Papaya",
				"Quince",
				"Raspberry",
				"Strawberry",
				"Tangerine",
				"Ugli Fruit",
				"Vanilla",
				"Walnut",
				"Xigua",
				"Yuzu",
				"Zucchini",
			]}
		/>
	</App>
</Story>

<Story
	name="Interactive"
	parameters={{docs: {disable: true}, controls: {disable: false}}}
	args={{
		variant: "primary",
		searchLabel: "Search...",
		nothingFoundLabel: "Nothing found...",
	}}
>
	{#snippet template(args)}
		<App lang="en">
			<Combobox
				options={["Option 1", "Option 2", "Option 3"]}
				variant={args.variant}
				searchLabel={args.searchLabel}
				nothingFoundLabel={args.nothingFoundLabel}
			/>
		</App>
	{/snippet}
</Story>
