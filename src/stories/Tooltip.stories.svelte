<script module>
	import {defineMeta} from "@storybook/addon-svelte-csf";
	import Button from "@juvofy/lib/components/actions/Button.svelte";
	import Tooltip from "@juvofy/lib/components/feedback/Tooltip.svelte";
	import App from "../App.svelte";

	const {Story} = defineMeta({
		title: "Feedback/Tooltip",
		argTypes: {
			placement: {control: "radio", options: ["top", "bottom", "left", "right"]},
			content: {control: "text"},
		},
	});
</script>

<Story name="Placements" asChild>
	<App lang="en">
		<div class="flex flex-wrap gap-4 p-8">
			<Tooltip placement="top" content="Top"><Button>Top</Button></Tooltip>
			<Tooltip placement="bottom" content="Bottom"><Button>Bottom</Button></Tooltip>
			<Tooltip placement="left" content="Left"><Button>Left</Button></Tooltip>
			<Tooltip placement="right" content="Right"><Button>Right</Button></Tooltip>
		</div>
	</App>
</Story>

<Story name="On text" asChild>
	<App lang="en">
		<div class="p-12">
			Hover the <Tooltip placement="top" content="Reload the page" class="underline decoration-dotted"
				>refresh icon</Tooltip
			> for a hint.
		</div>
	</App>
</Story>

<Story name="Rich content" asChild>
	<App lang="en">
		<div class="p-12">
			<Tooltip placement="top">
				{#snippet content()}
					<div class="animate-bounce text-lg font-black text-orange-400">Wow!</div>
				{/snippet}
				<Button>Hover me</Button>
			</Tooltip>
		</div>
	</App>
</Story>

<Story
	name="Interactive"
	parameters={{docs: {disable: true}, controls: {disable: false}}}
	args={{placement: "top", content: "Hello"}}
>
	{#snippet template(args)}
		<App lang="en">
			<div class="p-12">
				<Tooltip placement={args.placement} content={args.content}
					><Button>Hover me</Button></Tooltip
				>
			</div>
		</App>
	{/snippet}
</Story>
