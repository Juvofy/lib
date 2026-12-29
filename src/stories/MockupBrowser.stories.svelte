<script module>
	import {defineMeta} from "@storybook/addon-svelte-csf";
	import MockupBrowser from "@juvofy/lib/components/mockup/MockupBrowser.svelte";
	import App from "../App.svelte";

	const {Story} = defineMeta({
		title: "Mockup/MockupBrowser",
		argTypes: {
			url: {control: "text"},
		},
	});
</script>

<Story name="Bordered" asChild>
	<App lang="en">
		<MockupBrowser url="https://daisyui.com" class="border-base-300 w-full border">
			<div class="border-base-300 grid h-80 place-content-center border-t">Hello!</div>
		</MockupBrowser>
	</App>
</Story>

<Story name="Background" asChild>
	<App lang="en">
		<MockupBrowser url="https://daisyui.com" class="bg-base-100 border-base-300 w-full border">
			<div class="grid h-80 place-content-center">Hello!</div>
		</MockupBrowser>
	</App>
</Story>

<Story
	name="Interactive"
	parameters={{docs: {disable: true}, controls: {disable: false}}}
	args={{url: "https://juvofy.com"}}
>
	{#snippet template(args)}
		<App lang="en">
			<MockupBrowser url={args.url} class="border-base-300 w-full border">
				<div class="border-base-300 grid h-80 place-content-center border-t">Hello!</div>
			</MockupBrowser>
		</App>
	{/snippet}
</Story>
