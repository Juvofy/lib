<script module>
	import {defineMeta} from "@storybook/addon-svelte-csf";
	import Kbd from "@juvofy/lib/components/display/Kbd.svelte";
	import App from "../App.svelte";

	const {Story} = defineMeta({
		title: "Display/Kbd",
		argTypes: {
			size: {control: "select", options: ["xs", "sm", "md", "lg", "xl"]},
			key: {control: "text"},
		},
	});
</script>

<Story name="Sizes" asChild>
	<App lang="en">
		<div class="flex items-center gap-2">
			<Kbd size="xs">Xsmall</Kbd>
			<Kbd size="sm">Small</Kbd>
			<Kbd size="md">Medium</Kbd>
			<Kbd size="lg">Large</Kbd>
			<Kbd size="xl">Xlarge</Kbd>
		</div>
	</App>
</Story>

<Story name="Combination" asChild>
	<App lang="en">
		<p>
			<Kbd>ctrl</Kbd> + <Kbd>shift</Kbd> + <Kbd>del</Kbd>
		</p>
	</App>
</Story>

<Story name="In text" asChild>
	<App lang="en">
		<p>Press <Kbd size="sm">F</Kbd> to pay respects.</p>
	</App>
</Story>

<Story name="Keyboard Shortcuts" asChild>
	<App lang="en">
		<div class="flex flex-col gap-2">
			<div><Kbd>⌘</Kbd> <Kbd>K</Kbd> Open command palette</div>
			<div><Kbd>ctrl</Kbd> <Kbd>S</Kbd> Save</div>
			<div><Kbd>Esc</Kbd> Close dialog</div>
		</div>
	</App>
</Story>

<Story name="Function Keys" asChild>
	<App lang="en">
		<div class="flex gap-1">
			{#each ["▲", "◀︎", "▼", "▶︎"] as arrow (arrow)}
				<Kbd>{arrow}</Kbd>
			{/each}
		</div>
		<div class="mt-2 flex gap-1">
			<Kbd>F1</Kbd>
			<Kbd>F2</Kbd>
			<Kbd>F12</Kbd>
		</div>
	</App>
</Story>

<Story
	name="Interactive"
	parameters={{docs: {disable: true}, controls: {disable: false}}}
	args={{size: "md", key: "Enter"}}
>
	{#snippet template(args)}
		<App lang="en">
			<Kbd size={args.size}>{args.key}</Kbd>
		</App>
	{/snippet}
</Story>
