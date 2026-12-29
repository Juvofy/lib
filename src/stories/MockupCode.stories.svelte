<script module>
	import {defineMeta} from "@storybook/addon-svelte-csf";
	import MockupCode from "@juvofy/lib/components/mockup/MockupCode.svelte";
	import {tw} from "@juvofy/lib/utils/tw";
	import App from "../App.svelte";

	const {Story} = defineMeta({
		title: "Mockup/MockupCode",
		argTypes: {
			lines: {control: "object"},
		},
	});
</script>

<Story name="Prefix" asChild>
	<App lang="en">
		<MockupCode class="w-full" lines={[{prefix: "$", text: "npm i daisyui"}]} />
	</App>
</Story>

<Story name="Colored lines" asChild>
	<App lang="en">
		<MockupCode
			class="w-full"
			lines={[
				{prefix: "$", text: "npm i daisyui"},
				{prefix: ">", text: "installing...", class: tw("text-warning")},
				{prefix: ">", text: "Done!", class: tw("text-success")},
			]}
		/>
	</App>
</Story>

<Story name="Line numbers" asChild>
	<App lang="en">
		<MockupCode
			class="w-full"
			lines={[
				{prefix: "1", text: "npm i daisyui"},
				{prefix: "2", text: "installing..."},
				{prefix: "3", text: "Error!", class: tw("bg-warning text-warning-content")},
			]}
		/>
	</App>
</Story>

<Story name="Plain lines" asChild>
	<App lang="en">
		<MockupCode class="w-full" lines={["const a = 1;", "const b = 2;", "console.log(a + b);"]} />
	</App>
</Story>

<Story
	name="Interactive"
	parameters={{docs: {disable: true}, controls: {disable: false}}}
	args={{lines: [{prefix: "$", text: "pnpm add @juvofy/lib"}, "plain line"]}}
>
	{#snippet template(args)}
		<App lang="en">
			<MockupCode class="w-full" lines={args.lines} />
		</App>
	{/snippet}
</Story>
