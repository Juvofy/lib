<script module>
	import {defineMeta} from "@storybook/addon-svelte-csf";
	import Collapse from "@juvofy/lib/components/display/Collapse.svelte";
	import {tw} from "@juvofy/lib/utils/tw";
	import App from "../App.svelte";

	const {Story} = defineMeta({
		title: "Display/Collapse",
		argTypes: {
			icon: {
				control: "select",
				options: [undefined, "arrow", "plus"],
			},
			open: {control: "boolean"},
		},
	});
</script>

<Story name="Icons" asChild>
	<App lang="en">
		<div class="flex flex-col gap-2">
			<Collapse class="bg-base-100 border-base-300 border">
				{#snippet title()}No icon{/snippet}
				Click the title to toggle the content.
			</Collapse>
			<Collapse icon="arrow" class="bg-base-100 border-base-300 border">
				{#snippet title()}Arrow icon{/snippet}
				Content with an arrow indicator.
			</Collapse>
			<Collapse icon="plus" class="bg-base-100 border-base-300 border">
				{#snippet title()}Plus icon{/snippet}
				Content with a plus/minus indicator.
			</Collapse>
		</div>
	</App>
</Story>

<Story name="Open by Default" asChild>
	<App lang="en">
		<Collapse open icon="arrow" class="bg-base-200">
			{#snippet title()}How do I create an account?{/snippet}
			Click the "Sign Up" button in the top right corner and follow the registration process.
		</Collapse>
	</App>
</Story>

<Story name="Custom summary" asChild>
	<App lang="en">
		<Collapse icon="plus" summary={{class: tw("font-semibold text-primary")}} class="bg-base-200">
			{#snippet title()}Styled title{/snippet}
			The `summary` prop passes attributes to the title element.
		</Collapse>
	</App>
</Story>

<Story
	name="Interactive"
	parameters={{docs: {disable: true}, controls: {disable: false}}}
	args={{icon: "arrow", open: false}}
>
	{#snippet template(args)}
		<App lang="en">
			<Collapse icon={args.icon} open={args.open} class="bg-base-100 border-base-300 border">
				{#snippet title()}Click to toggle{/snippet}
				Hidden content revealed.
			</Collapse>
		</App>
	{/snippet}
</Story>
