<script module>
	import {defineMeta} from "@storybook/addon-svelte-csf";
	import Countdown from "@juvofy/lib/components/display/Countdown.svelte";
	import CountdownDigit from "@juvofy/lib/components/display/CountdownDigit.svelte";
	import App from "../App.svelte";

	const {Story} = defineMeta({
		title: "Display/Countdown",
		argTypes: {
			variant: {
				control: "select",
				options: [
					undefined,
					"primary",
					"secondary",
					"accent",
					"neutral",
					"info",
					"success",
					"warning",
					"error",
				],
			},
		},
	});
</script>

<Story name="Clock" asChild>
	<App lang="en">
		<Countdown value={{days: 2, hours: 5, minutes: 30, seconds: 10}} />
	</App>
</Story>

<Story name="In boxes" asChild>
	<App lang="en">
		<Countdown value={{hours: 1, minutes: 15}} variant="neutral" />
	</App>
</Story>

<Story name="Colors" asChild>
	<App lang="en">
		<div class="flex flex-col gap-4">
			<Countdown value={{minutes: 10}} variant="primary" />
			<Countdown value={{minutes: 10}} variant="secondary" />
			<Countdown value={{minutes: 10}} variant="accent" />
		</div>
	</App>
</Story>

<Story name="Localized" asChild>
	<App lang="cs">
		<Countdown value={{days: 3, hours: 12}} />
	</App>
</Story>

<Story name="Until date" asChild>
	<App lang="en">
		<Countdown value={{till: new Date(Date.now() + 7 * 864e5)}} />
	</App>
</Story>

<Story name="Single digit" asChild>
	<App lang="en">
		<CountdownDigit value={60} interval={1000} class="font-mono text-6xl" />
	</App>
</Story>

<Story
	name="Interactive"
	parameters={{docs: {disable: true}, controls: {disable: false}}}
	args={{variant: "primary"}}
>
	{#snippet template(args)}
		<App lang="en">
			<Countdown value={{days: 1, hours: 2, minutes: 3, seconds: 4}} variant={args.variant} />
		</App>
	{/snippet}
</Story>
