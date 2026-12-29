<script module>
	import {defineMeta} from "@storybook/addon-svelte-csf";
	import RotatingTexts from "@juvofy/lib/components/display/RotatingTexts.svelte";
	import App from "../App.svelte";

	const {Story} = defineMeta({
		title: "Display/RotatingTexts",
		argTypes: {
			texts: {control: "object"},
		},
	});
</script>

<Story name="Word" asChild>
	<App lang="en">
		<div class="flex items-center gap-2">
			<span>Come Buy Our</span>
			<RotatingTexts texts={["Computers", "Phones", "Laptops", "KV-1"]} />
		</div>
	</App>
</Story>

<Story name="Sentence" asChild>
	<App lang="en">
		<RotatingTexts texts={["We", "Have", "Laptops", "On", "Sale!"]} />
	</App>
</Story>

<Story name="Styled" asChild>
	<App lang="en">
		<div class="text-4xl font-bold">
			Build
			<RotatingTexts class="text-primary" texts={["faster", "smarter", "together"]} />
		</div>
	</App>
</Story>

<Story
	name="Interactive"
	parameters={{docs: {disable: true}, controls: {disable: false}}}
	args={{texts: ["Computers", "Phones", "Laptops"]}}
>
	{#snippet template(args)}
		<App lang="en">
			<div class="flex items-center gap-2">
				<span>Come buy our</span>
				<RotatingTexts texts={args.texts} />
			</div>
		</App>
	{/snippet}
</Story>
