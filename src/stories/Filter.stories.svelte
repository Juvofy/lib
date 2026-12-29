<script module>
	import {defineMeta} from "@storybook/addon-svelte-csf";
	import Filter from "@juvofy/lib/components/controls/Filter.svelte";
	import App from "../App.svelte";

	const {Story} = defineMeta({
		title: "Controls/Filter",
		argTypes: {
			options: {control: "object"},
			resetLabel: {control: "text"},
		},
	});
</script>

<script lang="ts">
	let framework = $state<string>();
</script>

<Story name="Basic" asChild>
	<App lang="en">
		<Filter options={["Svelte", "Vue", "React"]} />
	</App>
</Story>

<Story name="Bound value" asChild>
	<App lang="en">
		<div class="flex flex-col gap-2">
			<Filter
				bind:value={framework}
				options={[
					{value: "sveltekit", label: "SvelteKit"},
					{value: "nuxt", label: "Nuxt"},
					{value: "next", label: "Next.js"},
				]}
			/>
			<p>Selected: {framework ?? "all"}</p>
		</div>
	</App>
</Story>

<Story
	name="Interactive"
	parameters={{docs: {disable: true}, controls: {disable: false}}}
	args={{options: ["Svelte", "Vue", "React", "Solid"], resetLabel: "Reset"}}
>
	{#snippet template(args)}
		<App lang="en">
			<Filter options={args.options} resetLabel={args.resetLabel} />
		</App>
	{/snippet}
</Story>
