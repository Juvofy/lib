<script module>
	import {defineMeta} from "@storybook/addon-svelte-csf";
	import Card from "@juvofy/lib/components/display/Card.svelte";
	import Stack from "@juvofy/lib/components/layout/Stack.svelte";
	import App from "../App.svelte";

	const {Story} = defineMeta({
		title: "Layout/Stack",
		argTypes: {
			placement: {control: "select", options: [undefined, "top", "bottom", "start", "end"]},
		},
	});
</script>

<Story name="Cards" asChild>
	<App lang="en">
		<Stack class="h-20 w-32">
			<div class="bg-primary text-primary-content rounded-box grid place-content-center">1</div>
			<div class="bg-accent text-accent-content rounded-box grid place-content-center">2</div>
			<div class="bg-secondary text-secondary-content rounded-box grid place-content-center">3</div>
		</Stack>
	</App>
</Story>

<Story name="Placements" asChild>
	<App lang="en">
		<div class="flex flex-wrap gap-12">
			<Stack placement="top" class="h-20 w-32">
				<Card class="bg-base-200 border-base-content/10 border text-center">Top</Card>
				<Card class="bg-base-200 border-base-content/10 border text-center">B</Card>
				<Card class="bg-base-200 border-base-content/10 border text-center">C</Card>
			</Stack>
			<Stack placement="start" class="h-20 w-32">
				<Card class="bg-base-200 border-base-content/10 border text-center">Start</Card>
				<Card class="bg-base-200 border-base-content/10 border text-center">B</Card>
				<Card class="bg-base-200 border-base-content/10 border text-center">C</Card>
			</Stack>
			<Stack placement="end" class="h-20 w-32">
				<Card class="bg-base-200 border-base-content/10 border text-center">End</Card>
				<Card class="bg-base-200 border-base-content/10 border text-center">B</Card>
				<Card class="bg-base-200 border-base-content/10 border text-center">C</Card>
			</Stack>
		</div>
	</App>
</Story>

<Story
	name="Interactive"
	parameters={{docs: {disable: true}, controls: {disable: false}}}
	args={{placement: "bottom"}}
>
	{#snippet template(args)}
		<App lang="en">
			<Stack placement={args.placement} class="h-20 w-32">
				<div class="bg-primary text-primary-content rounded-box grid place-content-center">1</div>
				<div class="bg-accent text-accent-content rounded-box grid place-content-center">2</div>
				<div class="bg-secondary text-secondary-content rounded-box grid place-content-center">
					3
				</div>
			</Stack>
		</App>
	{/snippet}
</Story>
