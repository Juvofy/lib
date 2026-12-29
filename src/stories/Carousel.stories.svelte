<script module>
	import {defineMeta} from "@storybook/addon-svelte-csf";
	import Carousel from "@juvofy/lib/components/display/Carousel.svelte";
	import CarouselItem from "@juvofy/lib/components/display/CarouselItem.svelte";
	import App from "../App.svelte";

	const {Story} = defineMeta({
		title: "Display/Carousel",
		argTypes: {
			snap: {
				control: "select",
				options: [undefined, "start", "center", "end"],
			},
			direction: {
				control: "radio",
				options: ["horizontal", "vertical"],
			},
		},
	});

	const images = [
		"https://img.daisyui.com/images/stock/photo-1559703248-dcaaec9fab78.webp",
		"https://img.daisyui.com/images/stock/photo-1565098772267-60af42b81ef2.webp",
		"https://img.daisyui.com/images/stock/photo-1572635148818-ef6fd45eb394.webp",
		"https://img.daisyui.com/images/stock/photo-1494253109108-2e30c049369b.webp",
		"https://img.daisyui.com/images/stock/photo-1550258987-190a2d41a8ba.webp",
	];
</script>

<Story name="Snap Center" asChild>
	<App lang="en">
		<Carousel snap="center" class="rounded-box">
			{#each images as src (src)}
				<CarouselItem><img {src} alt="Burger" /></CarouselItem>
			{/each}
		</Carousel>
	</App>
</Story>

<Story name="Full Width" asChild>
	<App lang="en">
		<Carousel class="rounded-box w-64">
			{#each images as src (src)}
				<CarouselItem class="w-full"><img {src} class="w-full" alt="Burger" /></CarouselItem>
			{/each}
		</Carousel>
	</App>
</Story>

<Story name="Vertical" asChild>
	<App lang="en">
		<Carousel direction="vertical" class="rounded-box h-96">
			{#each images as src (src)}
				<CarouselItem class="h-full"><img {src} alt="Burger" /></CarouselItem>
			{/each}
		</Carousel>
	</App>
</Story>

<Story
	name="Interactive"
	parameters={{docs: {disable: true}, controls: {disable: false}}}
	args={{snap: "end", direction: "horizontal"}}
>
	{#snippet template(args)}
		<App lang="en">
			<Carousel snap={args.snap} direction={args.direction} class="rounded-box h-96">
				{#each images as src (src)}
					<CarouselItem><img {src} alt="Burger" /></CarouselItem>
				{/each}
			</Carousel>
		</App>
	{/snippet}
</Story>
