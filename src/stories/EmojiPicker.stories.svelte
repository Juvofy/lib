<script module>
	import {defineMeta} from "@storybook/addon-svelte-csf";
	import EmojiPicker from "@juvofy/lib/components/controls/EmojiPicker.svelte";
	import App from "../App.svelte";

	const {Story} = defineMeta({
		title: "Controls/EmojiPicker",
		argTypes: {
			placeholder: {control: "text"},
			closeOnSelect: {control: "boolean"},
		},
	});
</script>

<script lang="ts">
	let mood = $state<string>();
</script>

<Story name="Basic" asChild>
	<App lang="en">
		<EmojiPicker />
	</App>
</Story>

<Story name="Bound value" asChild>
	<App lang="en">
		<EmojiPicker bind:value={mood} />
		<span>Mood: {mood ?? "not set"}</span>
	</App>
</Story>

<Story name="Preset value" asChild>
	<App lang="en">
		<EmojiPicker value="🚀" />
	</App>
</Story>

<Story name="Localized" asChild>
	<App lang="de">
		<EmojiPicker />
	</App>
</Story>

<Story name="Czech" asChild>
	<App lang="cs">
		<EmojiPicker />
	</App>
</Story>

<Story
	name="Interactive"
	parameters={{docs: {disable: true}, controls: {disable: false}}}
	args={{placeholder: "🙂", closeOnSelect: true}}
>
	{#snippet template(args)}
		<App lang="en">
			<EmojiPicker placeholder={args.placeholder} closeOnSelect={args.closeOnSelect} />
		</App>
	{/snippet}
</Story>
