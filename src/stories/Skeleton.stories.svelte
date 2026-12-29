<script module>
	import {defineMeta} from "@storybook/addon-svelte-csf";
	import Skeleton from "@juvofy/lib/components/feedback/Skeleton.svelte";
	import App from "../App.svelte";

	const {Story} = defineMeta({
		title: "Feedback/Skeleton",
		argTypes: {
			text: {control: "boolean"},
		},
	});
</script>

<Story name="Shapes" asChild>
	<App lang="en">
		<div class="flex w-52 flex-col gap-4">
			<Skeleton class="h-32 w-full" />
			<Skeleton class="h-4 w-28" />
			<Skeleton class="h-4 w-full" />
			<Skeleton class="h-4 w-full" />
		</div>
	</App>
</Story>

<Story name="Circle with content" asChild>
	<App lang="en">
		<div class="flex w-52 flex-col gap-4">
			<div class="flex items-center gap-4">
				<Skeleton class="h-16 w-16 shrink-0 rounded-full" />
				<div class="flex flex-col gap-4">
					<Skeleton class="h-4 w-20" />
					<Skeleton class="h-4 w-28" />
				</div>
			</div>
			<Skeleton class="h-32 w-full" />
		</div>
	</App>
</Story>

<Story name="Card placeholder" asChild>
	<App lang="en">
		<div class="flex w-64 flex-col gap-3">
			<Skeleton class="h-40 w-full" />
			<Skeleton class="h-5 w-2/3" />
			<Skeleton class="h-4 w-full" />
			<Skeleton class="h-4 w-5/6" />
		</div>
	</App>
</Story>

<Story name="Text" asChild>
	<App lang="en">
		<Skeleton text>AI is thinking harder...</Skeleton>
	</App>
</Story>

<Story
	name="Interactive"
	parameters={{docs: {disable: true}, controls: {disable: false}}}
	args={{text: false}}
>
	{#snippet template(args)}
		<App lang="en">
			<Skeleton class="h-8 w-52" text={args.text}>Loading...</Skeleton>
		</App>
	{/snippet}
</Story>
