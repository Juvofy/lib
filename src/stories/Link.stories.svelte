<script module>
	import {defineMeta} from "@storybook/addon-svelte-csf";
	import Link from "@juvofy/lib/components/navigation/Link.svelte";
	import App from "../App.svelte";

	const {Story} = defineMeta({
		title: "Navigation/Link",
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
			hover: {control: "boolean"},
		},
	});
</script>

<Story name="Variants" asChild>
	<App lang="en">
		<div class="flex flex-wrap gap-4">
			<Link href="#">Default</Link>
			<Link href="#" variant="primary">Primary</Link>
			<Link href="#" variant="secondary">Secondary</Link>
			<Link href="#" variant="accent">Accent</Link>
			<Link href="#" variant="neutral">Neutral</Link>
			<Link href="#" variant="info">Info</Link>
			<Link href="#" variant="success">Success</Link>
			<Link href="#" variant="warning">Warning</Link>
			<Link href="#" variant="error">Error</Link>
		</div>
	</App>
</Story>

<Story name="Hover" asChild>
	<App lang="en">
		<p>
			Tailwind CSS resets the style of links by default. Add <Link href="#" hover>link-hover</Link> to show
			an underline only on hover.
		</p>
	</App>
</Story>

<Story name="Colors with hover" asChild>
	<App lang="en">
		<div class="flex flex-wrap gap-4">
			<Link href="#" hover>Default</Link>
			<Link href="#" variant="primary" hover>Primary</Link>
			<Link href="#" variant="secondary" hover>Secondary</Link>
			<Link href="#" variant="accent" hover>Accent</Link>
			<Link href="#" variant="error" hover>Error</Link>
		</div>
	</App>
</Story>

<Story
	name="Interactive"
	parameters={{docs: {disable: true}, controls: {disable: false}}}
	args={{variant: "primary", hover: false}}
>
	{#snippet template(args)}
		<App lang="en">
			<Link href="#" variant={args.variant} hover={args.hover}>I'm a simple link</Link>
		</App>
	{/snippet}
</Story>
