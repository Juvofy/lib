<script module>
	import {defineMeta} from "@storybook/addon-svelte-csf";
	import Pagination from "@juvofy/lib/components/navigation/Pagination.svelte";
	import App from "../App.svelte";

	const {Story} = defineMeta({
		title: "Navigation/Pagination",
		argTypes: {
			size: {
				control: "select",
				options: ["xs", "sm", "md", "lg", "xl"],
			},
			pages: {control: "number"},
		},
	});
</script>

<script lang="ts">
	let page = $state(2);
</script>

<Story name="Basic" asChild>
	<App lang="en">
		<Pagination bind:page pages={4} />
		<p class="mt-2">Current page: {page}</p>
	</App>
</Story>

<Story name="Sizes" asChild>
	<App lang="en">
		<div class="flex flex-col gap-4">
			<Pagination size="xs" pages={4} />
			<Pagination size="sm" pages={4} />
			<Pagination size="md" pages={4} />
			<Pagination size="lg" pages={4} />
			<Pagination size="xl" pages={4} />
		</div>
	</App>
</Story>

<Story name="Few and many pages" asChild>
	<App lang="en">
		<div class="flex flex-col gap-4">
			<Pagination pages={2} />
			<Pagination pages={8} page={5} />
		</div>
	</App>
</Story>

<Story name="Custom labels" asChild>
	<App lang="en">
		<Pagination pages={3} page={2} previousLabel="Go back" nextLabel="Go forward" />
	</App>
</Story>

<Story
	name="Interactive"
	parameters={{docs: {disable: true}, controls: {disable: false}}}
	args={{size: "md", pages: 5}}
>
	{#snippet template(args)}
		<App lang="en">
			<Pagination size={args.size} pages={args.pages} />
		</App>
	{/snippet}
</Story>
