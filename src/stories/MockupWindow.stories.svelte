<script module>
	import {defineMeta} from "@storybook/addon-svelte-csf";
	import MockupWindow from "@juvofy/lib/components/mockup/MockupWindow.svelte";
	import App from "../App.svelte";

	const {Story} = defineMeta({
		title: "Mockup/MockupWindow",
		argTypes: {
			text: {control: "text"},
		},
	});
</script>

<Story name="Bordered" asChild>
	<App lang="en">
		<MockupWindow class="border-base-300 w-full border">
			<div class="border-base-300 grid h-80 place-content-center border-t">Hello!</div>
		</MockupWindow>
	</App>
</Story>

<Story name="Background" asChild>
	<App lang="en">
		<MockupWindow class="bg-base-100 border-base-300 w-full border">
			<div class="grid h-80 place-content-center">Hello!</div>
		</MockupWindow>
	</App>
</Story>

<Story
	name="Interactive"
	parameters={{docs: {disable: true}, controls: {disable: false}}}
	args={{text: "Hello!"}}
>
	{#snippet template(args)}
		<App lang="en">
			<MockupWindow class="border-base-300 w-full border">
				<div class="border-base-300 grid h-80 place-content-center border-t">{args.text}</div>
			</MockupWindow>
		</App>
	{/snippet}
</Story>
