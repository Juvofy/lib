<script module>
	import {defineMeta} from "@storybook/addon-svelte-csf";
	import Radio from "@juvofy/lib/components/controls/Radio.svelte";
	import App from "../App.svelte";

	const {Story} = defineMeta({
		title: "Controls/Radio",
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
			disabled: {control: "boolean"},
		},
	});
</script>

<script lang="ts">
	let plan = $state("monthly");
</script>

<Story name="Variants" asChild>
	<App lang="en">
		<div class="flex flex-wrap items-center gap-2">
			<Radio name="radio-variants" checked />
			<Radio name="radio-variants-primary" variant="primary" checked />
			<Radio name="radio-variants-secondary" variant="secondary" checked />
			<Radio name="radio-variants-accent" variant="accent" checked />
			<Radio name="radio-variants-neutral" variant="neutral" checked />
			<Radio name="radio-variants-info" variant="info" checked />
			<Radio name="radio-variants-success" variant="success" checked />
			<Radio name="radio-variants-warning" variant="warning" checked />
			<Radio name="radio-variants-error" variant="error" checked />
		</div>
	</App>
</Story>

<Story name="Sizes" asChild>
	<App lang="en">
		<div class="flex flex-wrap items-center gap-2">
			<Radio name="radio-sizes" size="xs" />
			<Radio name="radio-sizes" size="sm" />
			<Radio name="radio-sizes" size="md" checked />
			<Radio name="radio-sizes" size="lg" />
			<Radio name="radio-sizes" size="xl" />
		</div>
	</App>
</Story>

<Story name="Group" asChild>
	<App lang="en">
		<div class="flex flex-col gap-2">
			<Radio name="plan" value="monthly" label="Monthly" bind:group={plan} />
			<Radio name="plan" value="yearly" label="Yearly" bind:group={plan} />
			<Radio name="plan" value="lifetime" label="Lifetime" disabled bind:group={plan} />
			<p>Selected: {plan}</p>
		</div>
	</App>
</Story>

<Story name="Disabled" asChild>
	<App lang="en">
		<div class="flex flex-col gap-2">
			<Radio name="radio-disabled" label="Disabled" disabled />
			<Radio name="radio-disabled" label="Disabled checked" disabled checked />
		</div>
	</App>
</Story>

<Story
	name="Interactive"
	parameters={{docs: {disable: true}, controls: {disable: false}}}
	args={{variant: "primary", size: "md", disabled: false}}
>
	{#snippet template(args)}
		<App lang="en">
			<Radio
				name="radio-interactive"
				value="a"
				label="Option A"
				variant={args.variant}
				size={args.size}
				disabled={args.disabled}
			/>
			<Radio
				name="radio-interactive"
				value="b"
				label="Option B"
				variant={args.variant}
				size={args.size}
				disabled={args.disabled}
			/>
		</App>
	{/snippet}
</Story>
