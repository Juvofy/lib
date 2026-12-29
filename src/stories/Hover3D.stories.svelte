<script module>
	import {defineMeta} from "@storybook/addon-svelte-csf";
	import Card from "@juvofy/lib/components/display/Card.svelte";
	import Hover3D from "@juvofy/lib/components/display/Hover3D.svelte";
	import App from "../App.svelte";

	const {Story} = defineMeta({
		title: "Display/Hover3D",
		argTypes: {
			src: {control: "text"},
		},
	});
</script>

<Story name="Image" asChild>
	<App lang="en">
		<Hover3D>
			<figure class="max-w-100 rounded-2xl">
				<img src="https://img.daisyui.com/images/stock/creditcard.webp" alt="3D card" />
			</figure>
		</Hover3D>
	</App>
</Story>

<Story name="Card" asChild>
	<App lang="en">
		<Hover3D class="mx-2 my-12">
			<Card class="w-96 bg-black text-white">
				<div class="mb-10 flex justify-between">
					<div class="font-bold">BANK OF LATVERIA</div>
					<div class="text-5xl opacity-10">❁</div>
				</div>
				<div class="mb-4 text-lg opacity-40">0210 8820 1150 0222</div>
				<div class="flex justify-between">
					<div>
						<div class="text-xs opacity-20">CARD HOLDER</div>
						<div>VICTOR VON D.</div>
					</div>
					<div>
						<div class="text-xs opacity-20">EXPIRES</div>
						<div>29/08</div>
					</div>
				</div>
			</Card>
		</Hover3D>
	</App>
</Story>

<Story name="Gallery" asChild>
	<App lang="en">
		<div class="flex flex-wrap gap-6 p-4">
			{#each ["card-1", "card-2", "card-3"] as card (card)}
				<Hover3D>
					<figure class="w-48 rounded-2xl">
						<img src="https://img.daisyui.com/images/stock/{card}.webp" alt={card} />
					</figure>
				</Hover3D>
			{/each}
		</div>
	</App>
</Story>

<Story
	name="Interactive"
	parameters={{docs: {disable: true}, controls: {disable: false}}}
	args={{src: "https://img.daisyui.com/images/stock/card-1.webp"}}
>
	{#snippet template(args)}
		<App lang="en">
			<Hover3D>
				<figure class="w-60 rounded-2xl">
					<img src={args.src} alt="3D card" />
				</figure>
			</Hover3D>
		</App>
	{/snippet}
</Story>
