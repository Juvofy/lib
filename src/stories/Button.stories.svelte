<script module>
	import Add from "@material-symbols/svg-400/rounded/add.svg?icon";
	import {defineMeta} from "@storybook/addon-svelte-csf";
	import Button from "@juvofy/lib/components/actions/Button.svelte";
	import App from "../App.svelte";

	const colors = ["neutral", "primary", "secondary", "accent", "info", "success", "warning", "error"];

	const {Story} = defineMeta({
		title: "Actions/Button",
		argTypes: {
			variant: {control: "select", options: [undefined, ...colors]},
			size: {control: "select", options: ["xs", "sm", "md", "lg", "xl"]},
			decoration: {
				control: "select",
				options: [undefined, "outline", "dash", "soft", "ghost", "link"],
			},
			shape: {control: "select", options: [undefined, "wide", "block", "square", "circle"]},
			active: {control: "boolean"},
			disabled: {control: "boolean"},
		},
	});
</script>

<Story name="Colors" asChild>
	<App lang="en">
		<Button variant="neutral">Neutral</Button>
		<Button variant="primary">Primary</Button>
		<Button variant="secondary">Secondary</Button>
		<Button variant="accent">Accent</Button>
		<Button variant="info">Info</Button>
		<Button variant="success">Success</Button>
		<Button variant="warning">Warning</Button>
		<Button variant="error">Error</Button>
	</App>
</Story>

<Story name="Sizes" asChild>
	<App lang="en">
		<Button size="xs">Xsmall</Button>
		<Button size="sm">Small</Button>
		<Button>Medium</Button>
		<Button size="lg">Large</Button>
		<Button size="xl">Xlarge</Button>
	</App>
</Story>

<Story name="Decorations" asChild>
	<App lang="en">
		<Button decoration="outline" variant="primary">Outline</Button>
		<Button decoration="dash" variant="primary">Dash</Button>
		<Button decoration="soft" variant="primary">Soft</Button>
		<Button decoration="ghost">Ghost</Button>
		<Button decoration="link">Link</Button>
	</App>
</Story>

<Story name="Shapes" asChild>
	<App lang="en">
		<Button shape="wide">Wide</Button>
		<Button shape="square" aria-label="Add"><Add class="size-5 fill-current" /></Button>
		<Button shape="circle" aria-label="Add"><Add class="size-5 fill-current" /></Button>
		<Button shape="block">Block</Button>
	</App>
</Story>

<Story name="With icon" asChild>
	<App lang="en">
		<Button variant="primary"><Add class="size-5 fill-current" /> Add item</Button>
		<Button variant="primary" decoration="outline">Add item <Add class="size-5 fill-current" /></Button>
	</App>
</Story>

<Story name="States" asChild>
	<App lang="en">
		<Button variant="primary" active>Active</Button>
		<Button variant="primary" disabled>Disabled</Button>
		<Button variant="primary" decoration="outline" disabled>Disabled outline</Button>
	</App>
</Story>

<Story name="Elements" asChild>
	<App lang="en">
		<Button>Button</Button>
		<Button type="link" href="#top" variant="primary">Anchor</Button>
		<Button tag="span" variant="secondary">Span</Button>
	</App>
</Story>

<Story
	name="Interactive"
	parameters={{docs: {disable: true}, controls: {disable: false}}}
	args={{
		variant: "primary",
		size: "md",
		decoration: "soft",
		shape: "wide",
		active: false,
		disabled: false,
	}}
>
	{#snippet template(args)}
		<App lang="en">
			<Button
				variant={args.variant}
				size={args.size}
				decoration={args.decoration}
				shape={args.shape}
				active={args.active}
				disabled={args.disabled}
			>
				Button
			</Button>
		</App>
	{/snippet}
</Story>
