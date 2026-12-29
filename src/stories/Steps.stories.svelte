<script module>
	import {defineMeta} from "@storybook/addon-svelte-csf";
	import Step from "@juvofy/lib/components/navigation/Step.svelte";
	import Steps from "@juvofy/lib/components/navigation/Steps.svelte";
	import App from "../App.svelte";

	const {Story} = defineMeta({
		title: "Navigation/Steps",
		argTypes: {
			direction: {
				control: "radio",
				options: ["horizontal", "vertical"],
			},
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
		},
	});
</script>

<Story name="Horizontal" asChild>
	<App lang="en">
		<Steps>
			<Step variant="primary">Register</Step>
			<Step variant="primary">Choose plan</Step>
			<Step>Purchase</Step>
			<Step>Receive Product</Step>
		</Steps>
	</App>
</Story>

<Story name="Vertical" asChild>
	<App lang="en">
		<Steps direction="vertical">
			<Step variant="primary">Register</Step>
			<Step variant="primary">Choose plan</Step>
			<Step>Purchase</Step>
			<Step>Receive Product</Step>
		</Steps>
	</App>
</Story>

<Story name="Custom content and icons" asChild>
	<App lang="en">
		<Steps>
			<Step variant="neutral" content="?">Step 1</Step>
			<Step variant="neutral" content="!">Step 2</Step>
			<Step variant="neutral" content="✓">Step 3</Step>
			<Step variant="info">
				{#snippet icon()}😎{/snippet}
				Step 4
			</Step>
			<Step variant="error" content="✕">Step 5</Step>
		</Steps>
	</App>
</Story>

<Story name="Colors" asChild>
	<App lang="en">
		<Steps>
			<Step variant="info">Info</Step>
			<Step variant="success">Success</Step>
			<Step variant="warning">Warning</Step>
			<Step variant="error">Error</Step>
		</Steps>
	</App>
</Story>

<Story
	name="Interactive"
	parameters={{docs: {disable: true}, controls: {disable: false}}}
	args={{direction: "horizontal", variant: "primary"}}
>
	{#snippet template(args)}
		<App lang="en">
			<Steps direction={args.direction}>
				<Step variant={args.variant}>Fly to moon</Step>
				<Step variant={args.variant}>Shrink the moon</Step>
				<Step>Grab the moon</Step>
				<Step>Sit on toilet</Step>
			</Steps>
		</App>
	{/snippet}
</Story>
