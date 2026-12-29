<script module lang="ts">
	import {defineMeta} from "@storybook/addon-svelte-csf";
	import Mask from "@juvofy/lib/components/layout/Mask.svelte";
	import App from "../App.svelte";

	const shapes = [
		"squircle",
		"heart",
		"hexagon",
		"hexagon-2",
		"decagon",
		"pentagon",
		"diamond",
		"circle",
		"star",
		"star-2",
		"triangle",
		"triangle-2",
		"triangle-3",
		"triangle-4",
	] as const;

	const photo = "https://img.daisyui.com/images/stock/photo-1567653418876-5bb0e566e1c2.webp";

	const {Story} = defineMeta({
		title: "Layout/Mask",
		argTypes: {
			shape: {control: "select", options: shapes},
			half: {control: "select", options: [undefined, "1", "2"]},
		},
	});
</script>

<Story name="Shapes" asChild>
	<App lang="en">
		<div class="flex flex-wrap gap-4">
			{#each shapes as shape (shape)}
				<Mask {shape} class="w-24" src={photo} />
			{/each}
		</div>
	</App>
</Story>

<Story name="Half stars" asChild>
	<App lang="en">
		<div class="flex">
			<Mask shape="star-2" half="1" class="bg-warning h-8 w-4" />
			<Mask shape="star-2" half="2" class="bg-warning h-8 w-4" />
			<Mask shape="star-2" half="1" class="bg-warning h-8 w-4" />
			<Mask shape="star-2" half="2" class="bg-base-300 h-8 w-4" />
		</div>
	</App>
</Story>

<Story name="Element content" asChild>
	<App lang="en">
		<Mask shape="hexagon" class="bg-primary text-primary-content grid h-24 w-24 place-items-center"
			>Hi!</Mask
		>
	</App>
</Story>

<Story
	name="Interactive"
	parameters={{docs: {disable: true}, controls: {disable: false}}}
	args={{shape: "heart", half: undefined}}
>
	{#snippet template(args)}
		<App lang="en">
			<Mask shape={args.shape} half={args.half} class="w-40" src={photo} />
		</App>
	{/snippet}
</Story>
