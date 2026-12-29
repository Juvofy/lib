<script module>
	import {defineMeta} from "@storybook/addon-svelte-csf";
	import Button from "@juvofy/lib/components/actions/Button.svelte";
	import Hero from "@juvofy/lib/components/layout/Hero.svelte";
	import {tw} from "@juvofy/lib/utils/tw";
	import App from "../App.svelte";

	const {Story} = defineMeta({
		title: "Layout/Hero",
		argTypes: {
			overlay: {control: "boolean"},
			image: {control: "text"},
		},
	});
</script>

<Story name="Centered" asChild>
	<App lang="en">
		<Hero class="bg-base-200 min-h-96">
			<div class="max-w-md text-center">
				<h1 class="text-5xl font-bold">Hello there</h1>
				<p class="py-6">
					Provident cupiditate voluptatem et in. Quaerat fugiat ut assumenda excepturi.
				</p>
				<Button variant="primary">Get Started</Button>
			</div>
		</Hero>
	</App>
</Story>

<Story name="With figure" asChild>
	<App lang="en">
		<Hero class="bg-base-200 min-h-96" content={{class: tw("flex-col lg:flex-row")}}>
			<img
				alt="Hero figure"
				src="https://img.daisyui.com/images/stock/photo-1635805737707-575885ab0820.webp"
				class="max-w-sm rounded-lg shadow-2xl"
			/>
			<div>
				<h1 class="text-5xl font-bold">Box Office News!</h1>
				<p class="py-6">
					Provident cupiditate voluptatem et in. Quaerat fugiat ut assumenda excepturi.
				</p>
				<Button variant="primary">Get Started</Button>
			</div>
		</Hero>
	</App>
</Story>

<Story name="Overlay image" asChild>
	<App lang="en">
		<Hero
			overlay
			image="https://img.daisyui.com/images/stock/photo-1507358522600-9f71e620c44e.webp"
			class="min-h-96"
		>
			<div class="text-neutral-content max-w-md text-center">
				<h1 class="mb-5 text-5xl font-bold">Hello there</h1>
				<p class="mb-5">
					Provident cupiditate voluptatem et in. Quaerat fugiat ut assumenda excepturi.
				</p>
				<Button variant="primary">Get Started</Button>
			</div>
		</Hero>
	</App>
</Story>

<Story
	name="Interactive"
	parameters={{docs: {disable: true}, controls: {disable: false}}}
	args={{
		overlay: true,
		image: "https://img.daisyui.com/images/stock/photo-1507358522600-9f71e620c44e.webp",
	}}
>
	{#snippet template(args)}
		<App lang="en">
			<Hero overlay={args.overlay} image={args.image} class="bg-base-200 min-h-96">
				<div class="text-neutral-content max-w-md text-center">
					<h1 class="text-5xl font-bold">Hello there</h1>
					<p class="py-6">Set an image and toggle the overlay.</p>
					<Button variant="primary">Get Started</Button>
				</div>
			</Hero>
		</App>
	{/snippet}
</Story>
