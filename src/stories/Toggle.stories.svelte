<script module>
	import {defineMeta} from "@storybook/addon-svelte-csf";
	import Toggle from "@juvofy/lib/components/controls/Toggle.svelte";
	import App from "../App.svelte";

	const {Story} = defineMeta({
		title: "Controls/Toggle",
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
			disabled: {control: "boolean"},
		},
	});
</script>

<Story name="Variants" asChild>
	<App lang="en">
		<div class="flex flex-wrap items-center gap-2">
			<Toggle checked />
			<Toggle checked variant="primary" />
			<Toggle checked variant="secondary" />
			<Toggle checked variant="accent" />
			<Toggle checked variant="neutral" />
			<Toggle checked variant="info" />
			<Toggle checked variant="success" />
			<Toggle checked variant="warning" />
			<Toggle checked variant="error" />
		</div>
	</App>
</Story>

<Story name="Sizes" asChild>
	<App lang="en">
		<div class="flex flex-wrap items-center gap-2">
			<Toggle checked size="xs" />
			<Toggle checked size="sm" />
			<Toggle checked size="md" />
			<Toggle checked size="lg" />
			<Toggle checked size="xl" />
		</div>
	</App>
</Story>

<Story name="States" asChild>
	<App lang="en">
		<div class="flex flex-col gap-2">
			<Toggle label="Notifications" />
			<Toggle label="Indeterminate" indeterminate />
			<Toggle label="Disabled" disabled />
			<Toggle label="Disabled checked" disabled checked />
		</div>
	</App>
</Story>

<Story
	name="Interactive"
	parameters={{docs: {disable: true}, controls: {disable: false}}}
	args={{variant: "primary", size: "md", label: "Dark mode", checked: true, disabled: false}}
>
	{#snippet template(args)}
		<App lang="en">
			<Toggle
				variant={args.variant}
				size={args.size}
				label={args.label}
				checked={args.checked}
				disabled={args.disabled}
			/>
		</App>
	{/snippet}
</Story>
