<script module>
	import {defineMeta} from "@storybook/addon-svelte-csf";
	import {fade, fly, slide} from "svelte/transition";
	import Toggle from "@juvofy/lib/components/controls/Toggle.svelte";
	import GenericElement from "@juvofy/lib/components/html/GenericElement.svelte";
	import App from "../App.svelte";

	const transitions = {none: undefined, fade, fly, slide};

	const {Story} = defineMeta({
		title: "HTML/GenericElement",
		args: {tag: "section", transition: "fade", text: "Rendered by GenericElement."},
		argTypes: {
			tag: {
				control: "select",
				options: ["div", "section", "article", "aside", "p", "span", "blockquote"],
			},
			transition: {control: "select", options: Object.keys(transitions)},
			text: {control: "text"},
		},
	});
</script>

<script lang="ts">
	let visible = $state(true);
	let interactiveVisible = $state(true);
</script>

<Story name="Any tag" asChild>
	<App lang="en">
		<div class="flex flex-col gap-2">
			<GenericElement tag="article" class="bg-base-200 rounded-box p-4"
				>An article element.</GenericElement
			>
			<GenericElement tag="blockquote" class="border-primary border-l-4 pl-4 italic">
				A blockquote element.
			</GenericElement>
			<GenericElement tag="p">A paragraph element.</GenericElement>
		</div>
	</App>
</Story>

<Story name="With transition" asChild>
	<App lang="en">
		<div class="mb-4">
			<Toggle bind:checked={visible} label="Visible" />
		</div>
		{#if visible}
			<GenericElement tag="section" transition={fade} class="bg-base-200 rounded-box p-4">
				A section element rendered by GenericElement, fading in and out.
			</GenericElement>
		{/if}
	</App>
</Story>

<Story name="Separate in and out" asChild>
	<App lang="en">
		<div class="mb-4">
			<Toggle bind:checked={visible} label="Visible" />
		</div>
		{#if visible}
			<GenericElement tag="div" in={fly} out={fade} class="bg-base-200 rounded-box p-4">
				Flies in, fades out.
			</GenericElement>
		{/if}
	</App>
</Story>

<Story name="Interactive" parameters={{docs: {disable: true}, controls: {disable: false}}}>
	{#snippet template(args)}
		<App lang="en">
			<div class="mb-4">
				<Toggle bind:checked={interactiveVisible} label="Visible" />
			</div>
			{#if interactiveVisible}
				{#key args.transition}
					<GenericElement
						tag={args.tag}
						transition={transitions[args.transition as keyof typeof transitions]}
						class="bg-base-200 rounded-box p-4"
					>
						{args.text}
					</GenericElement>
				{/key}
			{/if}
		</App>
	{/snippet}
</Story>
