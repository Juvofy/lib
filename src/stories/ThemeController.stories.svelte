<script module>
	import {defineMeta} from "@storybook/addon-svelte-csf";
	import ThemeController from "@juvofy/lib/components/actions/ThemeController.svelte";
	import App from "../App.svelte";

	const {Story} = defineMeta({
		title: "Actions/ThemeController",
		argTypes: {
			kind: {control: "select", options: ["toggle", "checkbox", "radio"]},
			value: {control: "select", options: ["light", "dark"]},
		},
	});
</script>

<Story name="Toggle" asChild>
	<App lang="en">
		<label class="flex cursor-pointer items-center gap-2">
			Light
			<ThemeController value="dark" />
			Dark
		</label>
	</App>
</Story>

<Story name="Checkbox" asChild>
	<App lang="en">
		<label class="flex cursor-pointer items-center gap-2">
			<ThemeController kind="checkbox" value="dark" />
			Dark mode
		</label>
	</App>
</Story>

<Story name="Radio" asChild>
	<App lang="en">
		<div class="flex flex-col gap-2">
			<label class="flex cursor-pointer items-center gap-2">
				<ThemeController kind="radio" name="theme-radios" value="light" />
				Light
			</label>
			<label class="flex cursor-pointer items-center gap-2">
				<ThemeController kind="radio" name="theme-radios" value="dark" />
				Dark
			</label>
		</div>
	</App>
</Story>

<Story
	name="Interactive"
	parameters={{docs: {disable: true}, controls: {disable: false}}}
	args={{kind: "toggle", value: "dark"}}
>
	{#snippet template(args)}
		<App lang="en">
			<label class="flex cursor-pointer items-center gap-2">
				<ThemeController kind={args.kind} value={args.value} />
				{args.value}
			</label>
		</App>
	{/snippet}
</Story>
