<script module>
	import {defineMeta} from "@storybook/addon-svelte-csf";
	import Checkbox from "@juvofy/lib/components/controls/Checkbox.svelte";
	import App from "../App.svelte";

	const {Story} = defineMeta({
		title: "Controls/Checkbox",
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
			label: {control: "text"},
			checked: {control: "boolean"},
			indeterminate: {control: "boolean"},
			disabled: {control: "boolean"},
		},
	});
</script>

<Story name="Variants" asChild>
	<App lang="en">
		<Checkbox checked />
		<Checkbox checked variant="primary" />
		<Checkbox checked variant="secondary" />
		<Checkbox checked variant="accent" />
		<Checkbox checked variant="neutral" />
		<Checkbox checked variant="info" />
		<Checkbox checked variant="success" />
		<Checkbox checked variant="warning" />
		<Checkbox checked variant="error" />
	</App>
</Story>

<Story name="Sizes" asChild>
	<App lang="en">
		<Checkbox checked size="xs" />
		<Checkbox checked size="sm" />
		<Checkbox checked size="md" />
		<Checkbox checked size="lg" />
		<Checkbox checked size="xl" />
	</App>
</Story>

<Story name="States" asChild>
	<App lang="en">
		<Checkbox label="Remember me" />
		<Checkbox label="Indeterminate" indeterminate />
		<Checkbox label="Disabled" disabled />
		<Checkbox label="Disabled checked" disabled checked />
	</App>
</Story>

<Story
	name="Interactive"
	parameters={{docs: {disable: true}, controls: {disable: false}}}
	args={{
		variant: "primary",
		size: "md",
		label: "Accept terms",
		checked: false,
		indeterminate: false,
		disabled: false,
	}}
>
	{#snippet template(args)}
		<App lang="en">
			<Checkbox
				variant={args.variant}
				size={args.size}
				label={args.label}
				checked={args.checked}
				indeterminate={args.indeterminate}
				disabled={args.disabled}
			/>
		</App>
	{/snippet}
</Story>
