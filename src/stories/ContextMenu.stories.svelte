<script module>
	import {defineMeta} from "@storybook/addon-svelte-csf";
	import ContextMenu from "@juvofy/lib/components/actions/ContextMenu.svelte";
	import ContextMenuOption from "@juvofy/lib/components/controls/ContextMenuOption.svelte";
	import App from "../App.svelte";

	const {Story} = defineMeta({
		title: "Actions/ContextMenu",
		argTypes: {
			hint: {control: "text"},
			firstOption: {control: "text"},
			secondOption: {control: "text"},
			disabledOption: {control: "boolean"},
		},
	});
</script>

<script lang="ts">
	let simpleAction = $state("nothing yet");
	let nestedAction = $state("nothing yet");
	let interactiveAction = $state("nothing yet");
</script>

<Story name="Simple" asChild>
	<App lang="en">
		<ContextMenu>
			{#snippet content({contextMenu})}
				<div
					class="bg-base-200 rounded-box grid h-48 place-content-center border border-dashed"
					{@attach contextMenu}
				>
					Right-click here (last action: {simpleAction})
				</div>
			{/snippet}
			{#snippet menu()}
				<ContextMenuOption onuse={() => (simpleAction = "copy")}>Copy</ContextMenuOption>
				<ContextMenuOption onuse={() => (simpleAction = "paste")}>Paste</ContextMenuOption>
				<ContextMenuOption disabled>Delete (disabled)</ContextMenuOption>
			{/snippet}
		</ContextMenu>
	</App>
</Story>

<Story name="Nested" asChild>
	<App lang="en">
		<ContextMenu>
			{#snippet content({contextMenu})}
				<div
					class="bg-base-200 rounded-box grid h-48 place-content-center border border-dashed"
					{@attach contextMenu}
				>
					Right-click here (last action: {nestedAction})
				</div>
			{/snippet}
			{#snippet menu()}
				<ContextMenuOption onuse={() => (nestedAction = "copy")}>Copy</ContextMenuOption>
				<ContextMenuOption onuse={() => (nestedAction = "paste")}>Paste</ContextMenuOption>
				<ContextMenuOption>
					{#snippet content()}Share{/snippet}
					{#snippet submenu()}
						<ContextMenuOption onuse={() => (nestedAction = "email")}>E-mail</ContextMenuOption>
						<ContextMenuOption onuse={() => (nestedAction = "link")}
							>Copy link</ContextMenuOption
						>
					{/snippet}
				</ContextMenuOption>
			{/snippet}
		</ContextMenu>
	</App>
</Story>

<Story
	name="Interactive"
	parameters={{docs: {disable: true}, controls: {disable: false}}}
	args={{hint: "Right-click here", firstOption: "Copy", secondOption: "Paste", disabledOption: false}}
>
	{#snippet template(args)}
		<App lang="en">
			<ContextMenu>
				{#snippet content({contextMenu})}
					<div
						class="bg-base-200 rounded-box grid h-48 place-content-center border border-dashed"
						{@attach contextMenu}
					>
						{args.hint} (last action: {interactiveAction})
					</div>
				{/snippet}
				{#snippet menu()}
					<ContextMenuOption onuse={() => (interactiveAction = args.firstOption)}>
						{args.firstOption}
					</ContextMenuOption>
					<ContextMenuOption
						disabled={args.disabledOption}
						onuse={() => (interactiveAction = args.secondOption)}
					>
						{args.secondOption}
					</ContextMenuOption>
				{/snippet}
			</ContextMenu>
		</App>
	{/snippet}
</Story>
