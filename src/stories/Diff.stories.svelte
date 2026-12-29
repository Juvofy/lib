<script module>
	import {defineMeta} from "@storybook/addon-svelte-csf";
	import Diff from "@juvofy/lib/components/display/Diff.svelte";
	import App from "../App.svelte";

	const {Story} = defineMeta({
		title: "Display/Diff",
		argTypes: {
			text: {control: "text"},
		},
	});
</script>

<Story name="Images" asChild>
	<App lang="en">
		<Diff class="aspect-16/9">
			{#snippet before()}
				<img
					alt="daisy"
					src="https://img.daisyui.com/images/stock/photo-1560717789-0ac7c58ac90a.webp"
				/>
			{/snippet}
			{#snippet after()}
				<img
					alt="daisy blurred"
					src="https://img.daisyui.com/images/stock/photo-1560717789-0ac7c58ac90a-blur.webp"
				/>
			{/snippet}
		</Diff>
	</App>
</Story>

<Story name="Text" asChild>
	<App lang="en">
		<Diff class="aspect-16/9">
			{#snippet before()}
				<div class="bg-primary text-primary-content grid place-content-center text-9xl font-black">
					JUVOFY
				</div>
			{/snippet}
			{#snippet after()}
				<div class="bg-base-200 grid place-content-center text-9xl font-black">JUVOFY</div>
			{/snippet}
		</Diff>
	</App>
</Story>

<Story
	name="Interactive"
	parameters={{docs: {disable: true}, controls: {disable: false}}}
	args={{text: "JUVOFY"}}
>
	{#snippet template(args)}
		<App lang="en">
			<Diff class="aspect-16/9">
				{#snippet before()}
					<div
						class="bg-secondary text-secondary-content grid place-content-center text-8xl font-black"
					>
						{args.text}
					</div>
				{/snippet}
				{#snippet after()}
					<div class="bg-base-200 grid place-content-center text-8xl font-black">{args.text}</div>
				{/snippet}
			</Diff>
		</App>
	{/snippet}
</Story>
