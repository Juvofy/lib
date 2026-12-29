<script module>
	import {defineMeta} from "@storybook/addon-svelte-csf";
	import Accordion from "@juvofy/lib/components/display/Accordion.svelte";
	import AccordionGroup from "@juvofy/lib/components/display/AccordionGroup.svelte";
	import App from "../App.svelte";

	const {Story} = defineMeta({
		title: "Display/Accordion",
		argTypes: {
			icon: {
				control: "radio",
				options: ["arrow", "plus"],
			},
		},
	});
</script>

<Story name="Icons" asChild>
	<App lang="en">
		<AccordionGroup class="w-full">
			<Accordion class="bg-base-200 border-base-300 border">
				{#snippet label()}No icon{/snippet}
				{#snippet content()}Only one item in the group is open at a time.{/snippet}
			</Accordion>
			<Accordion icon="arrow" class="bg-base-200 border-base-300 border">
				{#snippet label()}Arrow icon{/snippet}
				{#snippet content()}Content with an arrow indicator.{/snippet}
			</Accordion>
			<Accordion icon="plus" class="bg-base-200 border-base-300 border">
				{#snippet label()}Plus icon{/snippet}
				{#snippet content()}Content with a plus/minus indicator.{/snippet}
			</Accordion>
		</AccordionGroup>
	</App>
</Story>

<Story name="Open by default" asChild>
	<App lang="en">
		<AccordionGroup class="w-full">
			<Accordion open icon="arrow" class="bg-base-200 border-base-300 border">
				{#snippet label()}How do I create an account?{/snippet}
				{#snippet content()}Click "Sign Up" in the top right corner and follow the steps.{/snippet}
			</Accordion>
			<Accordion icon="arrow" class="bg-base-200 border-base-300 border">
				{#snippet label()}I forgot my password{/snippet}
				{#snippet content()}Use the "Forgot password" link on the login page.{/snippet}
			</Accordion>
		</AccordionGroup>
	</App>
</Story>

<Story name="Group" asChild>
	<App lang="en">
		<AccordionGroup class="w-full">
			<Accordion icon="arrow" class="bg-base-200 border-base-300 border">
				{#snippet label()}Lorem{/snippet}
				{#snippet content()}
					Lorem ipsum dolor sit, amet consectetur adipisicing elit. Ut cumque neque tenetur
					perferendis quam repellat fuga distinctio qui! Non ducimus fugiat deserunt est molestiae
					dolor illo odit accusantium dolores aperiam.
				{/snippet}
			</Accordion>
			<Accordion icon="arrow" class="bg-base-200 border-base-300 border">
				{#snippet label()}Ipsum{/snippet}
				{#snippet content()}
					Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim
					veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo
					consequat.
				{/snippet}
			</Accordion>
		</AccordionGroup>
	</App>
</Story>

<Story
	name="Interactive"
	parameters={{docs: {disable: true}, controls: {disable: false}}}
	args={{icon: "arrow"}}
>
	{#snippet template(args)}
		<App lang="en">
			<AccordionGroup class="w-full">
				<Accordion icon={args.icon} class="bg-base-200 border-base-300 border">
					{#snippet label()}Lorem{/snippet}
					{#snippet content()}
						Lorem ipsum dolor sit, amet consectetur adipisicing elit. Ut cumque neque tenetur
						perferendis quam repellat fuga distinctio qui!
					{/snippet}
				</Accordion>
				<Accordion icon={args.icon} class="bg-base-200 border-base-300 border">
					{#snippet label()}Ipsum{/snippet}
					{#snippet content()}
						Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
					{/snippet}
				</Accordion>
			</AccordionGroup>
		</App>
	{/snippet}
</Story>
