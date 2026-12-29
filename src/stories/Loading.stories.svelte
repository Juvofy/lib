<script module>
	import {defineMeta} from "@storybook/addon-svelte-csf";
	import Loading from "@juvofy/lib/components/feedback/Loading.svelte";
	import App from "../App.svelte";

	const {Story} = defineMeta({
		title: "Feedback/Loading",
		argTypes: {
			kind: {control: "select", options: ["spinner", "dots", "ring", "ball", "bars", "infinity"]},
			size: {control: "select", options: ["xs", "sm", "md", "lg", "xl"]},
			variant: {
				control: "select",
				options: [
					undefined,
					"primary",
					"secondary",
					"accent",
					"neutral",
					"info",
					"success",
					"warning",
					"error",
				],
			},
		},
	});
</script>

<Story name="Kinds" asChild>
	<App lang="en">
		<div class="flex gap-4">
			<Loading kind="spinner" />
			<Loading kind="dots" />
			<Loading kind="ring" />
			<Loading kind="ball" />
			<Loading kind="bars" />
			<Loading kind="infinity" />
		</div>
	</App>
</Story>

<Story name="Sizes" asChild>
	<App lang="en">
		<div class="flex items-center gap-4">
			<Loading size="xs" />
			<Loading size="sm" />
			<Loading size="md" />
			<Loading size="lg" />
			<Loading size="xl" />
		</div>
	</App>
</Story>

<Story name="Colors" asChild>
	<App lang="en">
		<div class="flex gap-4">
			<Loading variant="primary" />
			<Loading variant="secondary" />
			<Loading variant="success" />
			<Loading variant="error" />
		</div>
	</App>
</Story>

<Story
	name="Interactive"
	parameters={{docs: {disable: true}, controls: {disable: false}}}
	args={{kind: "spinner", size: "md"}}
>
	{#snippet template(args)}
		<App lang="en">
			<Loading kind={args.kind} size={args.size} variant={args.variant} />
		</App>
	{/snippet}
</Story>
