<script module>
	import {defineMeta} from "@storybook/addon-svelte-csf";
	import Status from "@juvofy/lib/components/display/Status.svelte";
	import App from "../App.svelte";

	const {Story} = defineMeta({
		title: "Display/Status",
		argTypes: {
			variant: {
				control: "select",
				options: [
					"primary",
					"secondary",
					"warning",
					"success",
					"accent",
					"info",
					"neutral",
					"error",
				],
			},
			size: {
				control: "select",
				options: ["xs", "sm", "md", "lg", "xl"],
			},
		},
		args: {variant: "success", size: "md"},
	});
</script>

<Story name="Colors" asChild>
	<App lang="en">
		<div class="flex flex-wrap gap-4">
			<span><Status variant="primary" /> Primary</span>
			<span><Status variant="secondary" /> Secondary</span>
			<span><Status variant="warning" /> Warning</span>
			<span><Status variant="success" /> Success</span>
			<span><Status variant="accent" /> Accent</span>
			<span><Status variant="info" /> Info</span>
			<span><Status variant="neutral" /> Neutral</span>
			<span><Status variant="error" /> Error</span>
		</div>
	</App>
</Story>

<Story name="Sizes" asChild>
	<App lang="en">
		<div class="flex flex-wrap gap-4">
			<span><Status size="xs" /> Extra Small</span>
			<span><Status size="sm" /> Small</span>
			<span><Status size="md" /> Medium</span>
			<span><Status size="lg" /> Large</span>
			<span><Status size="xl" /> Extra Large</span>
		</div>
	</App>
</Story>

<Story name="Animated" asChild>
	<App lang="en">
		<div class="inline-grid *:[grid-area:1/1]">
			<Status variant="error" class="animate-ping" />
			<Status variant="error" />
		</div>
		Server is down
		<br />
		<Status variant="info" class="animate-bounce" /> Unread messages
	</App>
</Story>

<Story name="Interactive" parameters={{docs: {disable: true}, controls: {disable: false}}}>
	{#snippet template(args)}
		<App lang="en">
			<span><Status variant={args.variant} size={args.size} /> Service status</span>
		</App>
	{/snippet}
</Story>
