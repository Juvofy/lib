<script module>
	import {defineMeta} from "@storybook/addon-svelte-csf";
	import Button from "@juvofy/lib/components/actions/Button.svelte";
	import Megamenu from "@juvofy/lib/components/navigation/Megamenu.svelte";
	import Menu from "@juvofy/lib/components/navigation/Menu.svelte";
	import MenuItem from "@juvofy/lib/components/navigation/MenuItem.svelte";
	import App from "../App.svelte";

	const {Story} = defineMeta({
		title: "Navigation/Megamenu",
		argTypes: {
			size: {
				control: "select",
				options: ["xs", "sm", "md", "lg", "xl"],
			},
			direction: {
				control: "radio",
				options: ["horizontal", "vertical"],
			},
			wide: {control: "boolean"},
			full: {control: "boolean"},
		},
	});
</script>

{#snippet services()}
	<Menu>
		<MenuItem>Enterprise</MenuItem>
		<MenuItem>CRM software</MenuItem>
		<MenuItem>Security</MenuItem>
		<MenuItem>Consulting</MenuItem>
	</Menu>
{/snippet}

{#snippet ai()}
	<Menu>
		<MenuItem>AI infrastructure</MenuItem>
		<MenuItem>Image generation</MenuItem>
		<MenuItem>MCP servers</MenuItem>
	</Menu>
{/snippet}

{#snippet cloud()}
	<Menu direction="horizontal">
		<MenuItem>Cloud computing</MenuItem>
		<MenuItem>Storage solutions</MenuItem>
		<MenuItem>Database services</MenuItem>
		<MenuItem>CDN performance</MenuItem>
	</Menu>
{/snippet}

<Story name="Responsive" asChild>
	<App lang="en">
		<Button class="sm:hidden" popovertarget="megamenu-responsive">Menu</Button>
		<Megamenu
			id="megamenu-responsive"
			popover="auto"
			class="border-base-300 max-sm:megamenu-vertical w-full border p-2"
			items={[
				{label: "Services", content: services},
				{label: "AI", content: ai},
				{label: "Cloud Solutions", content: cloud},
			]}
		/>
	</App>
</Story>

<Story name="Plain links and buttons" asChild>
	<App lang="en">
		<Megamenu
			class="border-base-300 w-full border p-2"
			items={[
				{label: "Services", content: services},
				{label: "Cloud Solutions", content: cloud},
			]}
		>
			<a href="#documentation">Documentation</a>
			<a href="#pricing">Pricing</a>
			<button type="button">Login</button>
		</Megamenu>
	</App>
</Story>

<Story name="Wide" asChild>
	<App lang="en">
		<Megamenu
			wide
			class="border-base-300 w-full border p-2"
			items={[
				{label: "One", content: cloud},
				{label: "Two", content: cloud},
			]}
		/>
	</App>
</Story>

<Story name="Sizes" asChild>
	<App lang="en">
		<div class="flex flex-col gap-4">
			<Megamenu
				size="xs"
				class="border-base-300 w-full border p-2"
				items={[{label: "Extra small", content: ai}]}
			/>
			<Megamenu
				size="sm"
				class="border-base-300 w-full border p-2"
				items={[{label: "Small", content: ai}]}
			/>
			<Megamenu
				size="lg"
				class="border-base-300 w-full border p-2"
				items={[{label: "Large", content: ai}]}
			/>
			<Megamenu
				size="xl"
				class="border-base-300 w-full border p-2"
				items={[{label: "Extra large", content: ai}]}
			/>
		</div>
	</App>
</Story>

<Story
	name="Interactive"
	parameters={{docs: {disable: true}, controls: {disable: false}}}
	args={{size: "md", direction: "horizontal", wide: false, full: false}}
>
	{#snippet template(args)}
		<App lang="en">
			<Megamenu
				size={args.size}
				direction={args.direction}
				wide={args.wide}
				full={args.full}
				class="border-base-300 w-full border p-2"
				items={[
					{label: "Services", content: services},
					{label: "AI", content: ai},
					{label: "Cloud Solutions", content: cloud},
				]}
			/>
		</App>
	{/snippet}
</Story>
