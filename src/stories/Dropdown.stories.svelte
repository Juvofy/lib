<script module>
	import {defineMeta} from "@storybook/addon-svelte-csf";
	import Button from "@juvofy/lib/components/actions/Button.svelte";
	import Dropdown from "@juvofy/lib/components/actions/Dropdown.svelte";
	import MenuItem from "@juvofy/lib/components/navigation/MenuItem.svelte";
	import App from "../App.svelte";

	const {Story} = defineMeta({
		title: "Actions/Dropdown",
		argTypes: {
			placement: {control: "select", options: ["top", "bottom", "left", "right"]},
			align: {control: "select", options: ["start", "center", "end"]},
			popover: {control: "select", options: ["auto", "manual"]},
			label: {control: "text"},
		},
	});
</script>

<Story name="Button" asChild>
	<App lang="en">
		<Dropdown>
			{#snippet button({popover})}
				<Button variant="primary" class="w-fit" {@attach popover}>Open</Button>
			{/snippet}
			{#snippet content()}
				<MenuItem href="#top">Item 1</MenuItem>
				<MenuItem href="#top">Item 2</MenuItem>
			{/snippet}
		</Dropdown>
	</App>
</Story>

<Story name="Placements" asChild>
	<App lang="en">
		<div class="flex flex-wrap justify-center gap-4 py-24">
			<Dropdown placement="top">
				{#snippet button({popover})}
					<Button class="w-fit" {@attach popover}>Top</Button>
				{/snippet}
				{#snippet content()}
					<MenuItem href="#top">Item 1</MenuItem>
					<MenuItem href="#top">Item 2</MenuItem>
				{/snippet}
			</Dropdown>
			<Dropdown placement="bottom">
				{#snippet button({popover})}
					<Button class="w-fit" {@attach popover}>Bottom</Button>
				{/snippet}
				{#snippet content()}
					<MenuItem href="#top">Item 1</MenuItem>
					<MenuItem href="#top">Item 2</MenuItem>
				{/snippet}
			</Dropdown>
			<Dropdown placement="left">
				{#snippet button({popover})}
					<Button class="w-fit" {@attach popover}>Left</Button>
				{/snippet}
				{#snippet content()}
					<MenuItem href="#top">Item 1</MenuItem>
					<MenuItem href="#top">Item 2</MenuItem>
				{/snippet}
			</Dropdown>
			<Dropdown placement="right">
				{#snippet button({popover})}
					<Button class="w-fit" {@attach popover}>Right</Button>
				{/snippet}
				{#snippet content()}
					<MenuItem href="#top">Item 1</MenuItem>
					<MenuItem href="#top">Item 2</MenuItem>
				{/snippet}
			</Dropdown>
			<Dropdown align="end">
				{#snippet button({popover})}
					<Button class="w-fit" {@attach popover}>End-aligned</Button>
				{/snippet}
				{#snippet content()}
					<MenuItem href="#top">Item 1</MenuItem>
					<MenuItem href="#top">Item 2</MenuItem>
				{/snippet}
			</Dropdown>
		</div>
	</App>
</Story>

<Story name="Menu with sections" asChild>
	<App lang="en">
		<Dropdown>
			{#snippet button({popover})}
				<Button variant="neutral" class="w-fit" {@attach popover}>Account</Button>
			{/snippet}
			{#snippet title()}Signed in as Ada{/snippet}
			{#snippet content()}
				<MenuItem href="#top">Profile</MenuItem>
				<MenuItem href="#top">Settings</MenuItem>
				<MenuItem href="#top" class="text-error">Sign out</MenuItem>
			{/snippet}
		</Dropdown>
	</App>
</Story>

<Story
	name="Interactive"
	parameters={{docs: {disable: true}, controls: {disable: false}}}
	args={{placement: "bottom", popover: "auto", label: "Open"}}
>
	{#snippet template(args)}
		<App lang="en">
			<div class="flex justify-center py-24">
				<Dropdown placement={args.placement} align={args.align} popover={args.popover}>
					{#snippet button({popover})}
						<Button variant="primary" class="w-fit" {@attach popover}>{args.label}</Button>
					{/snippet}
					{#snippet content()}
						<MenuItem href="#top">Item 1</MenuItem>
						<MenuItem href="#top">Item 2</MenuItem>
					{/snippet}
				</Dropdown>
			</div>
		</App>
	{/snippet}
</Story>
