<script module>
	import {defineMeta} from "@storybook/addon-svelte-csf";
	import DoubleRangeSlider from "@juvofy/lib/components/controls/DoubleRangeSlider.svelte";
	import App from "../App.svelte";

	const {Story} = defineMeta({
		title: "Controls/DoubleRangeSlider",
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
			min: {control: "number"},
			max: {control: "number"},
		},
	});
</script>

<script lang="ts">
	let priceRange = $state<[number, number]>([200, 800]);
</script>

<Story name="Price Filter" asChild>
	<App lang="en">
		<span>
			Price range: {priceRange[0]}€ &ndash; {priceRange[1]}€
		</span>
		<DoubleRangeSlider min={0} max={1000} bind:value={priceRange} />
	</App>
</Story>

<Story name="Colors" asChild>
	<App lang="en">
		<div class="flex flex-col gap-4">
			<DoubleRangeSlider value={[20, 60]} />
			<DoubleRangeSlider variant="primary" value={[20, 60]} />
			<DoubleRangeSlider variant="secondary" value={[20, 60]} />
			<DoubleRangeSlider variant="accent" value={[20, 60]} />
			<DoubleRangeSlider variant="success" value={[20, 60]} />
			<DoubleRangeSlider variant="warning" value={[20, 60]} />
			<DoubleRangeSlider variant="error" value={[20, 60]} />
		</div>
	</App>
</Story>

<Story name="Custom step" asChild>
	<App lang="en">
		<DoubleRangeSlider min={0} max={100} step={10} value={[30, 70]} />
	</App>
</Story>

<Story
	name="Interactive"
	parameters={{docs: {disable: true}, controls: {disable: false}}}
	args={{variant: undefined, min: 0, max: 100}}
>
	{#snippet template(args)}
		<App lang="en">
			<DoubleRangeSlider variant={args.variant} min={args.min} max={args.max} />
		</App>
	{/snippet}
</Story>
