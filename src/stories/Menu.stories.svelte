<script module>
	import {defineMeta} from "@storybook/addon-svelte-csf";
	import Menu from "@juvofy/lib/components/navigation/Menu.svelte";
	import MenuItem from "@juvofy/lib/components/navigation/MenuItem.svelte";
	import {tw} from "@juvofy/lib/utils/tw";
	import App from "../App.svelte";

	const {Story} = defineMeta({
		title: "Navigation/Menu",
		argTypes: {
			size: {
				control: "select",
				options: ["xs", "sm", "md", "lg", "xl"],
			},
			direction: {
				control: "radio",
				options: ["horizontal", "vertical"],
			},
		},
	});
</script>

<Story name="Basic" asChild>
	<App lang="en">
		<Menu class="rounded-box bg-base-200 w-56">
			<MenuItem href="#1">Item 1</MenuItem>
			<MenuItem href="#2" active>Item 2</MenuItem>
			<MenuItem href="#3" disabled>Item 3</MenuItem>
		</Menu>
	</App>
</Story>

<Story name="Title and submenu" asChild>
	<App lang="en">
		<Menu class="rounded-box bg-base-200 w-56">
			{#snippet title()}Title{/snippet}
			<MenuItem>Item 1</MenuItem>
			<MenuItem open>
				Parent
				{#snippet submenu()}
					<MenuItem>Submenu 1</MenuItem>
					<MenuItem>Submenu 2</MenuItem>
				{/snippet}
			</MenuItem>
			<MenuItem>Item 3</MenuItem>
		</Menu>
	</App>
</Story>

<Story name="Horizontal" asChild>
	<App lang="en">
		<Menu direction="horizontal" class="rounded-box bg-base-200">
			<MenuItem>Item 1</MenuItem>
			<MenuItem>
				Parent
				{#snippet submenu()}
					<MenuItem>Submenu 1</MenuItem>
					<MenuItem>Submenu 2</MenuItem>
				{/snippet}
			</MenuItem>
			<MenuItem>Item 3</MenuItem>
		</Menu>
	</App>
</Story>

<Story name="Sizes" asChild>
	<App lang="en">
		<div class="flex flex-col gap-4">
			<Menu size="xs" class="rounded-box bg-base-200 w-56">
				<MenuItem>Xsmall 1</MenuItem>
				<MenuItem>Xsmall 2</MenuItem>
			</Menu>
			<Menu size="md" class="rounded-box bg-base-200 w-56">
				<MenuItem>Medium 1</MenuItem>
				<MenuItem>Medium 2</MenuItem>
			</Menu>
			<Menu size="xl" class="rounded-box bg-base-200 w-56">
				<MenuItem>Xlarge 1</MenuItem>
				<MenuItem>Xlarge 2</MenuItem>
			</Menu>
		</div>
	</App>
</Story>

<Story name="Active and disabled" asChild>
	<App lang="en">
		<Menu class="rounded-box bg-base-200 w-56">
			<MenuItem href="#inbox">Inbox</MenuItem>
			<MenuItem href="#drafts" active>Drafts (active)</MenuItem>
			<MenuItem href="#sent" focus>Sent (focus)</MenuItem>
			<MenuItem href="#archive" disabled>Archive (disabled)</MenuItem>
		</Menu>
	</App>
</Story>

<Story name="Inner attributes" asChild>
	<App lang="en">
		<Menu class="rounded-box bg-base-200 w-56">
			<MenuItem href="https://daisyui.com" inner={{target: "_blank", rel: "noopener noreferrer"}}>
				daisyUI (new tab)
			</MenuItem>
			<MenuItem inner={{"data-theme": "dark", "class": tw("bg-base-100 text-base-content")}}>
				Dark themed item
			</MenuItem>
		</Menu>
	</App>
</Story>

<Story
	name="Interactive"
	parameters={{docs: {disable: true}, controls: {disable: false}}}
	args={{size: "md", direction: "vertical"}}
>
	{#snippet template(args)}
		<App lang="en">
			<Menu size={args.size} direction={args.direction} class="rounded-box bg-base-200">
				<MenuItem>Item 1</MenuItem>
				<MenuItem active>Item 2</MenuItem>
				<MenuItem>Item 3</MenuItem>
			</Menu>
		</App>
	{/snippet}
</Story>
