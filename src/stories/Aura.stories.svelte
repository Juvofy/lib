<script module>
	import {defineMeta} from "@storybook/addon-svelte-csf";
	import Button from "@juvofy/lib/components/actions/Button.svelte";
	import Aura from "@juvofy/lib/components/display/Aura.svelte";
	import Card from "@juvofy/lib/components/display/Card.svelte";
	import App from "../App.svelte";

	const {Story} = defineMeta({
		title: "Display/Aura",
		argTypes: {
			decoration: {
				control: "select",
				options: [undefined, "dual", "rainbow", "holo", "gold", "silver", "glow"],
			},
			size: {
				control: "select",
				options: ["xs", "sm", "md", "lg", "xl"],
			},
		},
	});
</script>

<Story name="Decorations" asChild>
	<App lang="en">
		<div class="flex flex-wrap gap-8">
			<Aura><Card class="bg-base-100">Default</Card></Aura>
			<Aura decoration="dual"><Card class="bg-base-100">Dual</Card></Aura>
			<Aura decoration="rainbow">
				<Card class="bg-base-100">Rainbow</Card>
			</Aura>
			<Aura decoration="holo"><Card class="bg-base-100">Holo</Card></Aura>
			<Aura decoration="gold"><Card class="bg-base-100">Gold</Card></Aura>
			<Aura decoration="silver">
				<Card class="bg-base-100">Silver</Card>
			</Aura>
			<Aura decoration="glow"><Card class="bg-base-100">Glow</Card></Aura>
		</div>
	</App>
</Story>

<Story name="Sizes" asChild>
	<App lang="en">
		<div class="flex flex-wrap items-center gap-8">
			<Aura size="xs"><Button>Extra Small</Button></Aura>
			<Aura size="sm"><Button>Small</Button></Aura>
			<Aura size="md"><Button>Medium</Button></Aura>
			<Aura size="lg"><Button>Large</Button></Aura>
			<Aura size="xl"><Button>Extra Large</Button></Aura>
		</div>
	</App>
</Story>

<Story
	name="Interactive"
	parameters={{docs: {disable: true}, controls: {disable: false}}}
	args={{decoration: "rainbow", size: "md"}}
>
	{#snippet template(args)}
		<App lang="en">
			<Aura decoration={args.decoration} size={args.size}>
				<Card class="bg-base-100">This card has aura</Card>
			</Aura>
		</App>
	{/snippet}
</Story>
