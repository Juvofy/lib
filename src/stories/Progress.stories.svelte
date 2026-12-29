<script module>
	import {defineMeta} from "@storybook/addon-svelte-csf";
	import Progress from "@juvofy/lib/components/feedback/Progress.svelte";
	import App from "../App.svelte";

	const {Story} = defineMeta({
		title: "Feedback/Progress",
		argTypes: {
			variant: {
				control: "select",
				options: [
					undefined,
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
			value: {control: {type: "range", min: 0, max: 100}},
		},
	});
</script>

<Story name="Values" asChild>
	<App lang="en">
		<div class="flex w-56 flex-col gap-2">
			<Progress value={0} />
			<Progress value={10} />
			<Progress value={40} />
			<Progress value={70} />
			<Progress value={100} />
		</div>
	</App>
</Story>

<Story name="Variants" asChild>
	<App lang="en">
		<div class="flex w-56 flex-col gap-2">
			<Progress variant="primary" value={40} />
			<Progress variant="secondary" value={50} />
			<Progress variant="accent" value={60} />
			<Progress variant="success" value={70} />
			<Progress variant="info" value={75} />
			<Progress variant="warning" value={80} />
			<Progress variant="error" value={90} />
			<Progress variant="neutral" value={95} />
		</div>
	</App>
</Story>

<Story name="Indeterminate" asChild>
	<App lang="en">
		<Progress class="w-56" />
	</App>
</Story>

<Story
	name="Interactive"
	parameters={{docs: {disable: true}, controls: {disable: false}}}
	args={{variant: "primary", value: 40}}
>
	{#snippet template(args)}
		<App lang="en">
			<Progress class="w-56" variant={args.variant} value={args.value} />
		</App>
	{/snippet}
</Story>
