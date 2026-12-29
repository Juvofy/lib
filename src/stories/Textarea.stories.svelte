<script module>
	import {defineMeta} from "@storybook/addon-svelte-csf";
	import Textarea from "@juvofy/lib/components/controls/Textarea.svelte";
	import App from "../App.svelte";

	const {Story} = defineMeta({
		title: "Controls/Textarea",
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
			placeholder: {control: "text"},
			disabled: {control: "boolean"},
		},
	});
</script>

<script lang="ts">
	let bio = $state("");
</script>

<Story name="Variants" asChild>
	<App lang="en">
		<div class="flex flex-col gap-2">
			<Textarea variant="primary" placeholder="Primary" />
			<Textarea variant="secondary" placeholder="Secondary" />
			<Textarea variant="accent" placeholder="Accent" />
			<Textarea variant="neutral" placeholder="Neutral" />
			<Textarea variant="info" placeholder="Info" />
			<Textarea variant="success" placeholder="Success" />
			<Textarea variant="warning" placeholder="Warning" />
			<Textarea variant="error" placeholder="Error" />
			<Textarea decoration="ghost" placeholder="Ghost" />
		</div>
	</App>
</Story>

<Story name="Sizes" asChild>
	<App lang="en">
		<div class="flex flex-col gap-2">
			<Textarea size="xs" placeholder="Xsmall" />
			<Textarea size="sm" placeholder="Small" />
			<Textarea size="md" placeholder="Medium" />
			<Textarea size="lg" placeholder="Large" />
			<Textarea size="xl" placeholder="Xlarge" />
		</div>
	</App>
</Story>

<Story name="Disabled" asChild>
	<App lang="en">
		<Textarea disabled placeholder="Disabled" />
	</App>
</Story>

<Story name="Rows and bound value" asChild>
	<App lang="en">
		<div class="flex flex-col gap-2">
			<Textarea rows={6} bind:value={bio} placeholder="Tell us about yourself" />
			<p>{bio.length} characters</p>
		</div>
	</App>
</Story>

<Story
	name="Interactive"
	parameters={{docs: {disable: true}, controls: {disable: false}}}
	args={{variant: "primary", size: "md", decoration: undefined, placeholder: "Bio", disabled: false}}
>
	{#snippet template(args)}
		<App lang="en">
			<Textarea
				variant={args.variant}
				size={args.size}
				decoration={args.decoration}
				placeholder={args.placeholder}
				disabled={args.disabled}
			/>
		</App>
	{/snippet}
</Story>
