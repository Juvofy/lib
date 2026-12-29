<script module>
	import {defineMeta} from "@storybook/addon-svelte-csf";
	import Card from "@juvofy/lib/components/display/Card.svelte";
	import HoverGallery from "@juvofy/lib/components/display/HoverGallery.svelte";
	import App from "../App.svelte";

	const {Story} = defineMeta({
		title: "Display/HoverGallery",
		argTypes: {
			images: {control: "object"},
		},
	});
</script>

<Story name="Images" asChild>
	<App lang="en">
		<HoverGallery
			class="max-w-60"
			images={[
				{src: "https://img.daisyui.com/images/stock/daisyui-hat-1.webp", alt: "Hat 1"},
				{src: "https://img.daisyui.com/images/stock/daisyui-hat-2.webp", alt: "Hat 2"},
				{src: "https://img.daisyui.com/images/stock/daisyui-hat-3.webp", alt: "Hat 3"},
				{src: "https://img.daisyui.com/images/stock/daisyui-hat-4.webp", alt: "Hat 4"},
			]}
		/>
	</App>
</Story>

<Story name="In Card" asChild>
	<App lang="en">
		<Card size="sm" class="bg-base-200 max-w-60 shadow">
			{#snippet image()}
				<HoverGallery>
					<img alt="Hat 1" src="https://img.daisyui.com/images/stock/daisyui-hat-1.webp" />
					<img alt="Hat 2" src="https://img.daisyui.com/images/stock/daisyui-hat-2.webp" />
					<img alt="Hat 3" src="https://img.daisyui.com/images/stock/daisyui-hat-3.webp" />
					<img alt="Hat 4" src="https://img.daisyui.com/images/stock/daisyui-hat-4.webp" />
				</HoverGallery>
			{/snippet}
			{#snippet title()}
				daisyUI Hat
				<span class="ms-auto font-normal">$25</span>
			{/snippet}
			<p>High Quality classic cap hat with stitch logo</p>
		</Card>
	</App>
</Story>

<Story
	name="Interactive"
	parameters={{docs: {disable: true}, controls: {disable: false}}}
	args={{
		images: [
			{src: "https://img.daisyui.com/images/stock/daisyui-hat-1.webp", alt: "Hat 1"},
			{src: "https://img.daisyui.com/images/stock/daisyui-hat-2.webp", alt: "Hat 2"},
		],
	}}
>
	{#snippet template(args)}
		<App lang="en">
			<HoverGallery class="max-w-60" images={args.images} />
		</App>
	{/snippet}
</Story>
