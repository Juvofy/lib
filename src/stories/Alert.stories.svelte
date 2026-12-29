<script module>
	import CheckCircle from "@material-symbols/svg-400/rounded/check_circle.svg?icon";
	import ErrorIcon from "@material-symbols/svg-400/rounded/error.svg?icon";
	import Info from "@material-symbols/svg-400/rounded/info.svg?icon";
	import Warning from "@material-symbols/svg-400/rounded/warning.svg?icon";
	import {defineMeta} from "@storybook/addon-svelte-csf";
	import Button from "@juvofy/lib/components/actions/Button.svelte";
	import Alert from "@juvofy/lib/components/feedback/Alert.svelte";
	import App from "../App.svelte";

	const {Story} = defineMeta({
		title: "Feedback/Alert",
		argTypes: {
			variant: {control: "select", options: [undefined, "info", "success", "warning", "error"]},
			decoration: {control: "select", options: [undefined, "outline", "dash", "soft"]},
			direction: {control: "select", options: [undefined, "vertical", "horizontal"]},
			text: {control: "text"},
		},
	});
</script>

<Story name="Variants" asChild>
	<App lang="en">
		<div class="flex flex-col gap-2">
			<Alert variant="info">
				{#snippet icon()}<Info class="size-6 fill-current" />{/snippet}
				New software update available.
			</Alert>
			<Alert variant="success">
				{#snippet icon()}<CheckCircle class="size-6 fill-current" />{/snippet}
				Your purchase has been confirmed!
			</Alert>
			<Alert variant="warning">
				{#snippet icon()}<Warning class="size-6 fill-current" />{/snippet}
				Warning: Invalid email address!
			</Alert>
			<Alert variant="error">
				{#snippet icon()}<ErrorIcon class="size-6 fill-current" />{/snippet}
				Error! Task failed successfully.
			</Alert>
		</div>
	</App>
</Story>

<Story name="Default" asChild>
	<App lang="en">
		<Alert>
			{#snippet icon()}<Info class="text-info size-6 fill-current" />{/snippet}
			12 unread messages. Tap to see.
		</Alert>
	</App>
</Story>

<Story name="Decorations" asChild>
	<App lang="en">
		<div class="flex flex-col gap-2">
			<Alert variant="info" decoration="soft">Soft alert</Alert>
			<Alert variant="success" decoration="outline">Outline alert</Alert>
			<Alert variant="warning" decoration="dash">Dash alert</Alert>
			<Alert variant="error" decoration="outline">Outline error alert</Alert>
		</div>
	</App>
</Story>

<Story name="Directions" asChild>
	<App lang="en">
		<div class="flex flex-col gap-2">
			<Alert variant="info" direction="horizontal">Horizontal layout (default)</Alert>
			<Alert variant="info" direction="vertical">Vertical layout</Alert>
		</div>
	</App>
</Story>

<Story name="With actions" asChild>
	<App lang="en">
		<Alert direction="vertical" class="sm:alert-horizontal">
			{#snippet icon()}<Info class="text-info size-6 fill-current" />{/snippet}
			We use cookies for no reason.
			{#snippet actions()}
				<Button size="sm">Deny</Button>
				<Button size="sm" variant="primary">Accept</Button>
			{/snippet}
		</Alert>
	</App>
</Story>

<Story
	name="Interactive"
	parameters={{docs: {disable: true}, controls: {disable: false}}}
	args={{variant: "info", decoration: "soft", direction: "horizontal", text: "Hello!"}}
>
	{#snippet template(args)}
		<App lang="en">
			<Alert variant={args.variant} decoration={args.decoration} direction={args.direction}>
				{args.text}
			</Alert>
		</App>
	{/snippet}
</Story>
