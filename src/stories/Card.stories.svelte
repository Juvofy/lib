<script module>
	import {defineMeta} from "@storybook/addon-svelte-csf";
	import Button from "@juvofy/lib/components/actions/Button.svelte";
	import Card from "@juvofy/lib/components/display/Card.svelte";
	import App from "../App.svelte";

	const {Story} = defineMeta({
		title: "Display/Card",
		args: {size: "md", decoration: "border", text: "Card content"},
		argTypes: {
			text: {control: "text"},
			size: {
				control: "select",
				options: ["xs", "sm", "md", "lg", "xl"],
			},
			decoration: {
				control: "select",
				options: [undefined, "border", "dash"],
			},
		},
	});
</script>

<Story name="Sizes" asChild>
	<App lang="en">
		<Card size="xs" class="bg-base-100 shadow-sm">Extra Small</Card>
		<Card size="sm" class="bg-base-100 shadow-sm">Small</Card>
		<Card size="md" class="bg-base-100 shadow-sm">Medium</Card>
		<Card size="lg" class="bg-base-100 shadow-sm">Large</Card>
		<Card size="xl" class="bg-base-100 shadow-sm">Extra Large</Card>
	</App>
</Story>

<Story name="Decorations" asChild>
	<App lang="en">
		<Card decoration="border" class="bg-base-100">Border</Card>
		<Card decoration="dash" class="bg-base-100">Dash</Card>
	</App>
</Story>

<Story name="With image" asChild>
	<App lang="en">
		<Card class="bg-base-100 w-96 shadow-sm">
			{#snippet image()}
				<img
					src="https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp"
					alt="Shoes"
				/>
			{/snippet}
			{#snippet title()}Shoes{/snippet}
			<p>
				A card component has a figure, a body part, and inside body there are title and actions
				parts.
			</p>
			{#snippet actions()}
				<Button variant="primary">Buy Now</Button>
			{/snippet}
		</Card>
	</App>
</Story>

<Story name="Title and actions" asChild>
	<App lang="en">
		<Card class="bg-base-100 w-96 shadow-sm">
			{#snippet title()}Card title{/snippet}
			<p>The title is rendered at the top and actions are aligned to the end.</p>
			{#snippet actions()}
				<Button>Cancel</Button>
				<Button variant="primary">Accept</Button>
			{/snippet}
		</Card>
	</App>
</Story>

<Story name="Interactive" parameters={{docs: {disable: true}, controls: {disable: false}}}>
	{#snippet template(args)}
		<App lang="en">
			<Card size={args.size} decoration={args.decoration} class="bg-base-100">{args.text}</Card>
		</App>
	{/snippet}
</Story>
