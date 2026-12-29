<script module>
	import {defineMeta} from "@storybook/addon-svelte-csf";
	import Otp from "@juvofy/lib/components/controls/Otp.svelte";
	import App from "../App.svelte";

	const {Story} = defineMeta({
		title: "Controls/Otp",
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
			length: {control: "number"},
			joined: {control: "boolean"},
		},
	});
</script>

<script lang="ts">
	let code = $state("");
</script>

<Story name="Basic" asChild>
	<App lang="en">
		<div class="flex flex-col gap-4">
			<Otp length={4} required bind:value={code} />
			<p>Code: {code}</p>
			<Otp />
			<Otp length={4} joined />
		</div>
	</App>
</Story>

<Story name="Variants" asChild>
	<App lang="en">
		<div class="flex flex-col gap-4">
			<Otp length={4} variant="primary" />
			<Otp length={4} variant="secondary" />
			<Otp length={4} variant="accent" />
			<Otp length={4} variant="success" />
			<Otp length={4} variant="warning" />
			<Otp length={4} variant="error" />
		</div>
	</App>
</Story>

<Story name="Sizes" asChild>
	<App lang="en">
		<div class="flex flex-col gap-4">
			<Otp length={4} size="xs" />
			<Otp length={4} size="sm" />
			<Otp length={4} size="md" />
			<Otp length={4} size="lg" />
			<Otp length={4} size="xl" />
		</div>
	</App>
</Story>

<Story name="Disabled" asChild>
	<App lang="en">
		<Otp length={4} disabled value="1234" />
	</App>
</Story>

<Story
	name="Interactive"
	parameters={{docs: {disable: true}, controls: {disable: false}}}
	args={{variant: "primary", size: "md", length: 6, joined: false}}
>
	{#snippet template(args)}
		<App lang="en">
			<Otp variant={args.variant} size={args.size} length={args.length} joined={args.joined} />
		</App>
	{/snippet}
</Story>
