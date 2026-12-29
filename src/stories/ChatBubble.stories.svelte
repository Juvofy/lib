<script module>
	import {defineMeta} from "@storybook/addon-svelte-csf";
	import Avatar from "@juvofy/lib/components/display/Avatar.svelte";
	import ChatBubble from "@juvofy/lib/components/display/ChatBubble.svelte";
	import {tw} from "@juvofy/lib/utils/tw";
	import App from "../App.svelte";

	const {Story} = defineMeta({
		title: "Display/ChatBubble",
		argTypes: {
			side: {
				control: "radio",
				options: ["start", "end"],
			},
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
			text: {control: "text"},
		},
	});
</script>

<Story name="Sides" asChild>
	<App lang="en">
		<ChatBubble side="start">It's over Anakin, <br />I have the high ground.</ChatBubble>
		<ChatBubble side="end">You underestimate my power!</ChatBubble>
	</App>
</Story>

<Story name="With Image, Header and Footer" asChild>
	<App lang="en">
		<ChatBubble side="start">
			{#snippet image()}
				<Avatar
					src="https://img.daisyui.com/images/profile/demo/kenobee@192.webp"
					alt="Obi-Wan Kenobi"
					innerClass={tw("w-10 rounded-full")}
				/>
			{/snippet}
			{#snippet header()}
				Obi-Wan Kenobi <time class="text-xs opacity-50">12:45</time>
			{/snippet}
			{#snippet footer()}<span class="opacity-50">Delivered</span>{/snippet}
			You were the Chosen One!
		</ChatBubble>
		<ChatBubble side="end">
			{#snippet image()}
				<Avatar
					src="https://img.daisyui.com/images/profile/demo/anakeen@192.webp"
					alt="Anakin"
					innerClass={tw("w-10 rounded-full")}
				/>
			{/snippet}
			{#snippet header()}
				Anakin <time class="text-xs opacity-50">12:46</time>
			{/snippet}
			{#snippet footer()}<span class="opacity-50">Seen at 12:46</span>{/snippet}
			I hate you!
		</ChatBubble>
	</App>
</Story>

<Story name="Variants" asChild>
	<App lang="en">
		<ChatBubble variant="primary">What kind of nonsense is this</ChatBubble>
		<ChatBubble variant="secondary">Put me on the Council and not make me a Master!??</ChatBubble>
		<ChatBubble variant="accent">That's never been done in the history of the Jedi.</ChatBubble>
		<ChatBubble variant="neutral">It's insulting!</ChatBubble>
		<ChatBubble side="end" variant="info">Calm down, Anakin.</ChatBubble>
		<ChatBubble side="end" variant="success">You have been given a great honor.</ChatBubble>
		<ChatBubble side="end" variant="warning">To be on the Council at your age.</ChatBubble>
		<ChatBubble side="end" variant="error">It's never happened before.</ChatBubble>
	</App>
</Story>

<Story
	name="Interactive"
	parameters={{docs: {disable: true}, controls: {disable: false}}}
	args={{side: "start", variant: "primary", text: "Hello there!"}}
>
	{#snippet template(args)}
		<App lang="en">
			<ChatBubble side={args.side} variant={args.variant}>{args.text}</ChatBubble>
		</App>
	{/snippet}
</Story>
