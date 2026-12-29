<script module>
	import {defineMeta} from "@storybook/addon-svelte-csf";
	import MockupPhone from "@juvofy/lib/components/mockup/MockupPhone.svelte";
	import {tw} from "@juvofy/lib/utils/tw";
	import App from "../App.svelte";

	const {Story} = defineMeta({
		title: "Mockup/MockupPhone",
		argTypes: {
			text: {control: "text"},
		},
	});
</script>

<Story name="Text" asChild>
	<App lang="en">
		<MockupPhone displayClass={tw("grid place-content-center bg-neutral-900 text-white")}
			>It's Glowtime.</MockupPhone
		>
	</App>
</Story>

<Story name="Wallpaper" asChild>
	<App lang="en">
		<MockupPhone class="border-[#ff8938]">
			<img alt="wallpaper" src="https://img.daisyui.com/images/stock/453966.webp" />
		</MockupPhone>
	</App>
</Story>

<Story
	name="Interactive"
	parameters={{docs: {disable: true}, controls: {disable: false}}}
	args={{text: "Hello!"}}
>
	{#snippet template(args)}
		<App lang="en">
			<MockupPhone displayClass={tw("grid place-content-center bg-neutral-900 text-white")}
				>{args.text}</MockupPhone
			>
		</App>
	{/snippet}
</Story>
