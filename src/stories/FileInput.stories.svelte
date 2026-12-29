<script module>
	import {defineMeta} from "@storybook/addon-svelte-csf";
	import FileInput from "@juvofy/lib/components/controls/FileInput.svelte";
	import App from "../App.svelte";

	const {Story} = defineMeta({
		title: "Controls/FileInput",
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
			decoration: {control: "select", options: [undefined, "ghost"]},
			multiple: {control: "boolean"},
			disabled: {control: "boolean"},
		},
	});
</script>

<script lang="ts">
	let files = $state<FileList>();
</script>

<Story name="Variants" asChild>
	<App lang="en">
		<div class="flex flex-col gap-2">
			<FileInput />
			<FileInput variant="primary" />
			<FileInput variant="secondary" />
			<FileInput variant="accent" />
			<FileInput variant="neutral" />
			<FileInput variant="info" />
			<FileInput variant="success" />
			<FileInput variant="warning" />
			<FileInput variant="error" />
			<FileInput decoration="ghost" />
		</div>
	</App>
</Story>

<Story name="Sizes" asChild>
	<App lang="en">
		<div class="flex flex-col gap-2">
			<FileInput size="xs" />
			<FileInput size="sm" />
			<FileInput size="md" />
			<FileInput size="lg" />
			<FileInput size="xl" />
		</div>
	</App>
</Story>

<Story name="Disabled" asChild>
	<App lang="en">
		<FileInput disabled />
	</App>
</Story>

<Story name="Accepts images only" asChild>
	<App lang="en">
		<FileInput accept="image/*" variant="primary" />
	</App>
</Story>

<Story name="Bound files" asChild>
	<App lang="en">
		<div class="flex flex-col gap-2">
			<FileInput multiple bind:files />
			<ul>
				{#each files ?? [] as file (file.name)}
					<li>{file.name}</li>
				{/each}
			</ul>
		</div>
	</App>
</Story>

<Story
	name="Interactive"
	parameters={{docs: {disable: true}, controls: {disable: false}}}
	args={{variant: "primary", size: "md", decoration: undefined, multiple: false, disabled: false}}
>
	{#snippet template(args)}
		<App lang="en">
			<FileInput
				variant={args.variant}
				size={args.size}
				decoration={args.decoration}
				multiple={args.multiple}
				disabled={args.disabled}
			/>
		</App>
	{/snippet}
</Story>
