<script module>
	import {defineMeta} from "@storybook/addon-svelte-csf";
	import Card from "@juvofy/lib/components/display/Card.svelte";
	import Divider from "@juvofy/lib/components/layout/Divider.svelte";
	import App from "../App.svelte";

	const {Story} = defineMeta({
		title: "Layout/Divider",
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
			direction: {control: "radio", options: ["vertical", "horizontal"]},
			placement: {control: "select", options: [undefined, "start", "end"]},
			text: {control: "text"},
		},
	});
</script>

<Story name="Vertical" asChild>
	<App lang="en">
		<div class="flex w-full flex-col">
			<Card class="bg-base-300 h-20"><span class="m-auto">content</span></Card>
			<Divider>OR</Divider>
			<Card class="bg-base-300 h-20"><span class="m-auto">content</span></Card>
		</div>
	</App>
</Story>

<Story name="Horizontal" asChild>
	<App lang="en">
		<div class="flex w-full">
			<Card class="bg-base-300 h-20 grow"><span class="m-auto">content</span></Card>
			<Divider direction="horizontal">OR</Divider>
			<Card class="bg-base-300 h-20 grow"><span class="m-auto">content</span></Card>
		</div>
	</App>
</Story>

<Story name="Variants" asChild>
	<App lang="en">
		<div class="flex w-full flex-col">
			<Divider>Default</Divider>
			<Divider variant="neutral">Neutral</Divider>
			<Divider variant="primary">Primary</Divider>
			<Divider variant="secondary">Secondary</Divider>
			<Divider variant="accent">Accent</Divider>
			<Divider variant="success">Success</Divider>
			<Divider variant="warning">Warning</Divider>
			<Divider variant="info">Info</Divider>
			<Divider variant="error">Error</Divider>
		</div>
	</App>
</Story>

<Story name="Placements" asChild>
	<App lang="en">
		<div class="flex w-full flex-col">
			<Divider placement="start">Start</Divider>
			<Divider>Default</Divider>
			<Divider placement="end">End</Divider>
		</div>
	</App>
</Story>

<Story name="Without text" asChild>
	<App lang="en">
		<div class="flex w-full flex-col">
			<Card class="bg-base-300 h-20"><span class="m-auto">content</span></Card>
			<Divider />
			<Card class="bg-base-300 h-20"><span class="m-auto">content</span></Card>
		</div>
	</App>
</Story>

<Story
	name="Interactive"
	parameters={{docs: {disable: true}, controls: {disable: false}}}
	args={{variant: "primary", direction: "vertical", placement: "start", text: "OR"}}
>
	{#snippet template(args)}
		<App lang="en">
			<div class="flex h-40 w-full flex-col">
				<Divider variant={args.variant} direction={args.direction} placement={args.placement}>
					{args.text}
				</Divider>
			</div>
		</App>
	{/snippet}
</Story>
