<script module>
	import {defineMeta} from "@storybook/addon-svelte-csf";
	import Button from "@juvofy/lib/components/actions/Button.svelte";
	import Menu from "@juvofy/lib/components/navigation/Menu.svelte";
	import MenuItem from "@juvofy/lib/components/navigation/MenuItem.svelte";
	import Navbar from "@juvofy/lib/components/navigation/Navbar.svelte";
	import App from "../App.svelte";

	const {Story} = defineMeta({
		title: "Navigation/Navbar",
		argTypes: {
			brand: {control: "text"},
		},
	});
</script>

<Story name="Title only" asChild>
	<App lang="en">
		<Navbar class="bg-base-100 shadow-sm">
			<Button type="link" href="#" decoration="ghost" class="text-xl">daisyUI</Button>
		</Navbar>
	</App>
</Story>

<Story name="Start, center and end" asChild>
	<App lang="en">
		<Navbar class="bg-base-100 shadow-sm">
			{#snippet start()}
				<Button type="link" href="#" decoration="ghost" class="text-xl">daisyUI</Button>
			{/snippet}
			{#snippet center()}
				<Menu direction="horizontal" class="px-1">
					<MenuItem href="#1">Item 1</MenuItem>
					<MenuItem href="#3">Item 3</MenuItem>
				</Menu>
			{/snippet}
			{#snippet end()}
				<Button>Button</Button>
			{/snippet}
		</Navbar>
	</App>
</Story>

<Story name="Colors" asChild>
	<App lang="en">
		<div class="flex flex-col gap-4">
			<Navbar class="bg-primary text-primary-content shadow-sm">
				{#snippet start()}<span class="px-4 text-xl">Primary</span>{/snippet}
				{#snippet end()}<Button decoration="ghost">Login</Button>{/snippet}
			</Navbar>
			<Navbar class="bg-neutral text-neutral-content shadow-sm">
				{#snippet start()}<span class="px-4 text-xl">Neutral</span>{/snippet}
				{#snippet end()}<Button decoration="ghost">Login</Button>{/snippet}
			</Navbar>
		</div>
	</App>
</Story>

<Story
	name="Interactive"
	parameters={{docs: {disable: true}, controls: {disable: false}}}
	args={{brand: "daisyUI"}}
>
	{#snippet template(args)}
		<App lang="en">
			<Navbar class="bg-neutral text-neutral-content">
				{#snippet start()}
					<Button type="link" href="#" decoration="ghost" class="text-xl">{args.brand}</Button>
				{/snippet}
				{#snippet end()}
					<Button variant="primary">Login</Button>
				{/snippet}
			</Navbar>
		</App>
	{/snippet}
</Story>
