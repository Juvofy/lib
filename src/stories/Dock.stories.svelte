<script module>
	import Home from "@material-symbols/svg-400/rounded/home.svg?icon";
	import Inbox from "@material-symbols/svg-400/rounded/inbox.svg?icon";
	import Settings from "@material-symbols/svg-400/rounded/settings.svg?icon";
	import {defineMeta} from "@storybook/addon-svelte-csf";
	import Dock from "@juvofy/lib/components/navigation/Dock.svelte";
	import DockItem from "@juvofy/lib/components/navigation/DockItem.svelte";
	import App from "../App.svelte";

	const {Story} = defineMeta({
		title: "Navigation/Dock",
		argTypes: {
			size: {
				control: "select",
				options: ["xs", "sm", "md", "lg", "xl"],
			},
		},
	});
</script>

<script lang="ts">
	let current = $state("home");
</script>

{#snippet homeIcon()}<Home class="size-[1.2em] fill-current" />{/snippet}
{#snippet inboxIcon()}<Inbox class="size-[1.2em] fill-current" />{/snippet}
{#snippet settingsIcon()}<Settings class="size-[1.2em] fill-current" />{/snippet}

<Story name="Labels" asChild>
	<App lang="en">
		<Dock class="border-base-300 relative border">
			<DockItem label="Home" icon={homeIcon} />
			<DockItem label="Inbox" icon={inboxIcon} active />
			<DockItem label="Settings" icon={settingsIcon} />
		</Dock>
	</App>
</Story>

<Story name="Sizes" asChild>
	<App lang="en">
		<div class="flex flex-col gap-4">
			<Dock size="xs" class="border-base-300 relative border">
				<DockItem icon={homeIcon} active />
				<DockItem icon={inboxIcon} />
				<DockItem icon={settingsIcon} />
			</Dock>
			<Dock size="sm" class="border-base-300 relative border">
				<DockItem icon={homeIcon} active />
				<DockItem icon={inboxIcon} />
				<DockItem icon={settingsIcon} />
			</Dock>
			<Dock size="md" class="border-base-300 relative border">
				<DockItem icon={homeIcon} active />
				<DockItem icon={inboxIcon} />
				<DockItem icon={settingsIcon} />
			</Dock>
			<Dock size="lg" class="border-base-300 relative border">
				<DockItem icon={homeIcon} active />
				<DockItem icon={inboxIcon} />
				<DockItem icon={settingsIcon} />
			</Dock>
			<Dock size="xl" class="border-base-300 relative border">
				<DockItem icon={homeIcon} active />
				<DockItem icon={inboxIcon} />
				<DockItem icon={settingsIcon} />
			</Dock>
		</div>
	</App>
</Story>

<Story name="Icons only" asChild>
	<App lang="en">
		<Dock class="border-base-300 relative border">
			<DockItem icon={homeIcon} active />
			<DockItem icon={inboxIcon} />
			<DockItem icon={settingsIcon} />
		</Dock>
	</App>
</Story>

<Story
	name="Interactive"
	parameters={{docs: {disable: true}, controls: {disable: false}}}
	args={{size: "md"}}
>
	{#snippet template(args)}
		<App lang="en">
			<Dock size={args.size} class="border-base-300 relative border">
				<DockItem
					label="Home"
					icon={homeIcon}
					active={current === "home"}
					onclick={() => (current = "home")}
				/>
				<DockItem
					label="Inbox"
					icon={inboxIcon}
					active={current === "inbox"}
					onclick={() => (current = "inbox")}
				/>
				<DockItem
					label="Settings"
					icon={settingsIcon}
					active={current === "settings"}
					onclick={() => (current = "settings")}
				/>
			</Dock>
		</App>
	{/snippet}
</Story>
