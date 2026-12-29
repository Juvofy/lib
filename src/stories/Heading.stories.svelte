<script module>
	import {defineMeta} from "@storybook/addon-svelte-csf";
	import Heading from "@juvofy/lib/components/html/Heading.svelte";
	import App from "../App.svelte";

	const {Story} = defineMeta({
		title: "HTML/Heading",
		args: {level: 2, text: "Heading"},
		argTypes: {
			level: {control: "select", options: [1, 2, 3, 4, 5, 6]},
			text: {control: "text"},
		},
	});
</script>

<Story name="Levels" asChild>
	<App lang="en">
		<Heading level={1}>Heading 1</Heading>
		<Heading level={2}>Heading 2</Heading>
		<Heading level={3}>Heading 3</Heading>
		<Heading level={4}>Heading 4</Heading>
		<Heading level={5}>Heading 5</Heading>
		<Heading level={6}>Heading 6</Heading>
	</App>
</Story>

<Story name="Custom styling" asChild>
	<App lang="en">
		<div class="flex flex-col gap-2">
			<Heading level={1} class="text-primary text-4xl font-bold">Primary title</Heading>
			<Heading level={2} class="text-base-content/60 text-lg">A quieter subtitle</Heading>
		</div>
	</App>
</Story>

<Story name="Interactive" parameters={{docs: {disable: true}, controls: {disable: false}}}>
	{#snippet template(args)}
		<App lang="en">
			<Heading level={args.level}>{args.text}</Heading>
		</App>
	{/snippet}
</Story>
