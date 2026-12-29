<script module>
	import {defineMeta} from "@storybook/addon-svelte-csf";
	import Rating from "@juvofy/lib/components/controls/Rating.svelte";
	import {tw} from "@juvofy/lib/utils/tw";
	import App from "../App.svelte";

	const {Story} = defineMeta({
		title: "Controls/Rating",
		argTypes: {
			variant: {
				control: "select",
				options: [
					undefined,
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
			size: {control: "select", options: ["xs", "sm", "md", "lg", "xl"]},
			mask: {control: "select", options: ["star", "star-2", "heart"]},
			max: {control: "number"},
			half: {control: "boolean"},
			clearable: {control: "boolean"},
		},
	});
</script>

<script lang="ts">
	let score = $state(2.5);
</script>

<Story name="Masks and colors" asChild>
	<App lang="en">
		<div class="flex flex-col gap-2">
			<Rating value={2} />
			<Rating value={3} mask="star-2" variant="warning" />
			<Rating value={4} mask="heart" variant="error" class="gap-1" />
			<Rating value={2} mask="star-2" itemClass={tw("bg-green-500")} />
		</div>
	</App>
</Story>

<Story name="Sizes" asChild>
	<App lang="en">
		<div class="flex flex-col gap-2">
			<Rating value={2} size="xs" mask="star-2" variant="warning" />
			<Rating value={2} size="sm" mask="star-2" variant="warning" />
			<Rating value={2} size="md" mask="star-2" variant="warning" />
			<Rating value={2} size="lg" mask="star-2" variant="warning" />
			<Rating value={2} size="xl" mask="star-2" variant="warning" />
		</div>
	</App>
</Story>

<Story name="Half and clearable" asChild>
	<App lang="en">
		<div class="flex flex-col gap-2">
			<Rating bind:value={score} half clearable size="lg" mask="star-2" variant="success" />
			<p>Score: {score}</p>
		</div>
	</App>
</Story>

<Story name="Disabled" asChild>
	<App lang="en">
		<Rating value={3} disabled mask="star-2" variant="warning" />
	</App>
</Story>

<Story
	name="Interactive"
	parameters={{docs: {disable: true}, controls: {disable: false}}}
	args={{variant: "warning", size: "md", mask: "star-2", max: 5, half: false, clearable: true}}
>
	{#snippet template(args)}
		<App lang="en">
			<Rating
				variant={args.variant}
				size={args.size}
				mask={args.mask}
				max={args.max}
				half={args.half}
				clearable={args.clearable}
			/>
		</App>
	{/snippet}
</Story>
