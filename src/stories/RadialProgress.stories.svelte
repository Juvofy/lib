<script module>
	import {defineMeta} from "@storybook/addon-svelte-csf";
	import RadialProgress from "@juvofy/lib/components/feedback/RadialProgress.svelte";
	import App from "../App.svelte";

	const {Story} = defineMeta({
		title: "Feedback/RadialProgress",
		argTypes: {
			value: {control: {type: "range", min: 0, max: 100}},
			size: {control: "text"},
			thickness: {control: "text"},
			variant: {
				control: "select",
				options: [
					undefined,
					"primary",
					"secondary",
					"accent",
					"neutral",
					"info",
					"success",
					"warning",
					"error",
				],
			},
		},
	});
</script>

<Story name="Values" asChild>
	<App lang="en">
		<div class="flex gap-4">
			<RadialProgress value={0} />
			<RadialProgress value={20} />
			<RadialProgress value={60} />
			<RadialProgress value={80} />
			<RadialProgress value={100} />
		</div>
	</App>
</Story>

<Story name="Colors" asChild>
	<App lang="en">
		<div class="flex gap-4">
			<RadialProgress value={70} variant="primary" />
			<RadialProgress value={70} variant="secondary" />
			<RadialProgress value={70} variant="success" />
			<RadialProgress value={70} variant="error" />
		</div>
	</App>
</Story>

<Story name="Styled" asChild>
	<App lang="en">
		<div class="flex gap-4">
			<RadialProgress value={70} variant="primary" />
			<RadialProgress value={70} class="border-primary bg-primary text-primary-content border-4" />
			<RadialProgress value={70} size="12rem" thickness="2px" />
			<RadialProgress value={70} size="12rem" thickness="2rem">Done soon</RadialProgress>
		</div>
	</App>
</Story>

<Story
	name="Interactive"
	parameters={{docs: {disable: true}, controls: {disable: false}}}
	args={{value: 70, size: "5rem", thickness: "0.5rem"}}
>
	{#snippet template(args)}
		<App lang="en">
			<RadialProgress
				value={args.value}
				size={args.size}
				thickness={args.thickness}
				variant={args.variant}
			/>
		</App>
	{/snippet}
</Story>
