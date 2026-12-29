<script module>
	import {defineMeta} from "@storybook/addon-svelte-csf";
	import Slider from "@juvofy/lib/components/controls/Slider.svelte";
	import App from "../App.svelte";

	const {Story} = defineMeta({
		title: "Controls/Slider",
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
			size: {
				control: "select",
				options: ["xs", "sm", "md", "lg", "xl"],
			},
			min: {control: "number"},
			max: {control: "number"},
		},
	});
</script>

<script lang="ts">
	let volume = $state(30);
	const variants = [
		"primary",
		"secondary",
		"accent",
		"neutral",
		"info",
		"success",
		"warning",
		"error",
	] as const;
	const sizes = ["xs", "sm", "md", "lg", "xl"] as const;
</script>

<Story name="Colors" asChild>
	<App lang="en">
		<div class="flex flex-col gap-2">
			<Slider value={40} />
			{#each variants as variant (variant)}
				<Slider value={40} {variant} />
			{/each}
		</div>
	</App>
</Story>

<Story name="Sizes" asChild>
	<App lang="en">
		<div class="flex flex-col gap-2">
			{#each sizes as size (size)}
				<Slider value={50} {size} variant="primary" />
			{/each}
		</div>
	</App>
</Story>

<Story name="Bound value" asChild>
	<App lang="en">
		<div class="flex flex-col gap-2">
			<Slider bind:value={volume} min={0} max={100} variant="primary" aria-label="Volume" />
			<p>Volume: {volume}</p>
		</div>
	</App>
</Story>

<Story name="Steps" asChild>
	<App lang="en">
		<div class="flex flex-col gap-2">
			<Slider value={50} min={0} max={100} step={25} aria-label="Quarter steps" />
			<div class="flex justify-between px-2 text-xs">
				<span>0</span><span>25</span><span>50</span><span>75</span><span>100</span>
			</div>
		</div>
	</App>
</Story>

<Story name="Disabled" asChild>
	<App lang="en">
		<Slider value={60} disabled />
	</App>
</Story>

<Story
	name="Interactive"
	parameters={{docs: {disable: true}, controls: {disable: false}}}
	args={{variant: undefined, size: "md", min: 0, max: 100}}
>
	{#snippet template(args)}
		<App lang="en">
			<Slider value={50} variant={args.variant} size={args.size} min={args.min} max={args.max} />
		</App>
	{/snippet}
</Story>
