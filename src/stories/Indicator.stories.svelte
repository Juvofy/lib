<script module>
	import {defineMeta} from "@storybook/addon-svelte-csf";
	import Button from "@juvofy/lib/components/actions/Button.svelte";
	import Badge from "@juvofy/lib/components/display/Badge.svelte";
	import Status from "@juvofy/lib/components/display/Status.svelte";
	import Indicator from "@juvofy/lib/components/layout/Indicator.svelte";
	import App from "../App.svelte";

	const {Story} = defineMeta({
		title: "Layout/Indicator",
		argTypes: {
			horizontal: {control: "radio", options: ["start", "center", "end"]},
			vertical: {control: "radio", options: ["top", "middle", "bottom"]},
		},
	});
</script>

<Story name="Badge" asChild>
	<App lang="en">
		<Indicator>
			{#snippet item()}<Badge variant="secondary">new</Badge>{/snippet}
			<div class="bg-base-300 grid h-32 w-32 place-items-center">content</div>
		</Indicator>
	</App>
</Story>

<Story name="Placements" asChild>
	<App lang="en">
		<div class="flex flex-wrap gap-8">
			<Indicator horizontal="start" vertical="top">
				{#snippet item()}<Badge variant="primary">start top</Badge>{/snippet}
				<div class="bg-base-300 grid h-32 w-32 place-items-center">content</div>
			</Indicator>
			<Indicator horizontal="center" vertical="middle">
				{#snippet item()}<Badge variant="primary">center middle</Badge>{/snippet}
				<div class="bg-base-300 grid h-32 w-32 place-items-center">content</div>
			</Indicator>
			<Indicator horizontal="end" vertical="bottom">
				{#snippet item()}<Badge variant="primary">end bottom</Badge>{/snippet}
				<div class="bg-base-300 grid h-32 w-32 place-items-center">content</div>
			</Indicator>
		</div>
	</App>
</Story>

<Story name="On button" asChild>
	<App lang="en">
		<Indicator>
			{#snippet item()}<Badge variant="secondary">12</Badge>{/snippet}
			<Button>Inbox</Button>
		</Indicator>
	</App>
</Story>

<Story name="Status dot" asChild>
	<App lang="en">
		<Indicator>
			{#snippet item()}<Status variant="success" />{/snippet}
			<div class="bg-base-300 grid h-32 w-32 place-items-center">Online</div>
		</Indicator>
	</App>
</Story>

<Story
	name="Interactive"
	parameters={{docs: {disable: true}, controls: {disable: false}}}
	args={{horizontal: "end", vertical: "top"}}
>
	{#snippet template(args)}
		<App lang="en">
			<Indicator horizontal={args.horizontal} vertical={args.vertical}>
				{#snippet item()}<Badge variant="secondary">new</Badge>{/snippet}
				<div class="bg-base-300 grid h-32 w-32 place-items-center">content</div>
			</Indicator>
		</App>
	{/snippet}
</Story>
