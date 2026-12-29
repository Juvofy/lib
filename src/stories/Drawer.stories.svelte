<script module>
	import {defineMeta} from "@storybook/addon-svelte-csf";
	import Button from "@juvofy/lib/components/actions/Button.svelte";
	import Drawer from "@juvofy/lib/components/layout/Drawer.svelte";
	import Menu from "@juvofy/lib/components/navigation/Menu.svelte";
	import MenuItem from "@juvofy/lib/components/navigation/MenuItem.svelte";
	import App from "../App.svelte";

	const {Story} = defineMeta({
		title: "Layout/Drawer",
		argTypes: {
			end: {control: "boolean"},
			responsive: {control: "boolean"},
		},
	});
</script>

<script lang="ts">
	let basicOpen = $state(false);
	let endOpen = $state(false);
	let interactiveOpen = $state(false);
</script>

<Story name="Basic" asChild>
	<App lang="en">
		<Drawer bind:open={basicOpen}>
			<Button variant="primary" onclick={() => (basicOpen = true)}>Open drawer</Button>
			{#snippet side()}
				<Menu class="bg-base-200 min-h-full w-80 p-4">
					<MenuItem>Sidebar Item 1</MenuItem>
					<MenuItem>Sidebar Item 2</MenuItem>
				</Menu>
			{/snippet}
		</Drawer>
	</App>
</Story>

<Story name="End" asChild>
	<App lang="en">
		<Drawer end bind:open={endOpen}>
			<Button variant="primary" onclick={() => (endOpen = true)}>Open drawer</Button>
			{#snippet side()}
				<Menu class="bg-base-200 min-h-full w-80 p-4">
					<MenuItem>Sidebar Item 1</MenuItem>
					<MenuItem>Sidebar Item 2</MenuItem>
				</Menu>
			{/snippet}
		</Drawer>
	</App>
</Story>

<Story name="Responsive" asChild>
	<App lang="en">
		<Drawer responsive>
			<div class="p-4">Sidebar is always visible on large screens.</div>
			{#snippet side()}
				<Menu class="bg-base-200 min-h-full w-80 p-4">
					<MenuItem>Sidebar Item 1</MenuItem>
					<MenuItem>Sidebar Item 2</MenuItem>
				</Menu>
			{/snippet}
		</Drawer>
	</App>
</Story>

<Story
	name="Interactive"
	parameters={{docs: {disable: true}, controls: {disable: false}}}
	args={{end: false, responsive: false}}
>
	{#snippet template(args)}
		<App lang="en">
			<Drawer end={args.end} responsive={args.responsive} bind:open={interactiveOpen}>
				<Button variant="primary" onclick={() => (interactiveOpen = true)}>Open drawer</Button>
				{#snippet side()}
					<Menu class="bg-base-200 min-h-full w-80 p-4">
						<MenuItem>Sidebar Item 1</MenuItem>
						<MenuItem>Sidebar Item 2</MenuItem>
					</Menu>
				{/snippet}
			</Drawer>
		</App>
	{/snippet}
</Story>
