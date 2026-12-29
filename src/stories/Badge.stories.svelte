<script module>
	import {defineMeta} from "@storybook/addon-svelte-csf";
	import Badge from "@juvofy/lib/components/display/Badge.svelte";
	import App from "../App.svelte";

	const {Story} = defineMeta({
		title: "Display/Badge",
		args: {variant: "primary", size: "md", decoration: undefined, text: "Badge"},
		argTypes: {
			text: {control: "text"},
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
			size: {
				control: "select",
				options: ["xs", "sm", "md", "lg", "xl"],
			},
			decoration: {
				control: "select",
				options: [undefined, "outline", "dash", "soft", "ghost"],
			},
		},
	});
</script>

<Story name="Colors" asChild>
	<App lang="en">
		<Badge variant="primary">Primary</Badge>
		<Badge variant="secondary">Secondary</Badge>
		<Badge variant="warning">Warning</Badge>
		<Badge variant="success">Success</Badge>
		<Badge variant="accent">Accent</Badge>
		<Badge variant="info">Info</Badge>
		<Badge variant="neutral">Neutral</Badge>
		<Badge variant="error">Error</Badge>
	</App>
</Story>

<Story name="Sizes" asChild>
	<App lang="en">
		<Badge size="xs">Extra Small</Badge>
		<Badge size="sm">Small</Badge>
		<Badge size="md">Medium</Badge>
		<Badge size="lg">Large</Badge>
		<Badge size="xl">Extra Large</Badge>
	</App>
</Story>

<Story name="Decorations" asChild>
	<App lang="en">
		<Badge decoration="outline">Outline</Badge>
		<Badge decoration="dash">Dash</Badge>
		<Badge decoration="soft">Soft</Badge>
		<Badge decoration="ghost">Ghost</Badge>
	</App>
</Story>

<Story name="Colored decorations" asChild>
	<App lang="en">
		<Badge variant="success" decoration="soft">Paid</Badge>
		<Badge variant="warning" decoration="outline">Pending</Badge>
		<Badge variant="error" decoration="dash">Failed</Badge>
		<Badge variant="info" decoration="ghost">Draft</Badge>
	</App>
</Story>

<Story name="Interactive" parameters={{docs: {disable: true}, controls: {disable: false}}}>
	{#snippet template(args)}
		<App lang="en">
			<Badge variant={args.variant} size={args.size} decoration={args.decoration}>{args.text}</Badge>
		</App>
	{/snippet}
</Story>
