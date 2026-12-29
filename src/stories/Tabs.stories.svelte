<script module>
	import {defineMeta} from "@storybook/addon-svelte-csf";
	import Tab from "@juvofy/lib/components/navigation/Tab.svelte";
	import Tabs from "@juvofy/lib/components/navigation/Tabs.svelte";
	import App from "../App.svelte";

	const {Story} = defineMeta({
		title: "Navigation/Tabs",
		argTypes: {
			variant: {control: "radio", options: [undefined, "lift", "box", "border"]},
		},
	});
</script>

<Story name="Box" asChild>
	<App lang="en">
		<Tabs variant="box">
			<Tab id="one" label="Tab 1">Content of the first tab</Tab>
			<Tab id="two" label="Tab 2">Content of the second tab</Tab>
			<Tab id="three" label="Tab 3">Content of the third tab</Tab>
		</Tabs>
	</App>
</Story>

<Story name="Border" asChild>
	<App lang="en">
		<Tabs variant="border" tab="two">
			<Tab id="one" label="Tab 1">Content of the first tab</Tab>
			<Tab id="two" label="Tab 2">Initially selected through the bindable tab prop</Tab>
			<Tab id="three" label="Tab 3">Content of the third tab</Tab>
		</Tabs>
	</App>
</Story>

<Story name="Lift" asChild>
	<App lang="en">
		<Tabs variant="lift">
			<Tab id="one" label="Tab 1">Content of the first tab</Tab>
			<Tab id="two" label="Tab 2">Content of the second tab</Tab>
			<Tab id="three" label="Tab 3">Content of the third tab</Tab>
		</Tabs>
	</App>
</Story>

<Story name="Tab background" asChild>
	<App lang="en">
		<Tabs variant="lift">
			<Tab id="one" label="Tab 1" tabBg="var(--color-base-200)">Active tab uses base-200</Tab>
			<Tab id="two" label="Tab 2" tabBg="var(--color-base-200)">Content of the second tab</Tab>
		</Tabs>
	</App>
</Story>

<Story name="Default" asChild>
	<App lang="en">
		<Tabs>
			<Tab id="one" label="Tab 1">Content of the first tab</Tab>
			<Tab id="two" label="Tab 2">Content of the second tab</Tab>
		</Tabs>
	</App>
</Story>

<Story name="Disabled tab" asChild>
	<App lang="en">
		<Tabs variant="border">
			<Tab id="one" label="Tab 1">Content of the first tab</Tab>
			<Tab id="two" label="Tab 2 (disabled)" disabled>Not reachable</Tab>
			<Tab id="three" label="Tab 3">Content of the third tab</Tab>
		</Tabs>
	</App>
</Story>

<Story name="Label snippet" asChild>
	<App lang="en">
		<Tabs variant="box">
			<Tab id="one">
				{#snippet label()}<strong>Bold</strong>{/snippet}
				Label rendered from a snippet
			</Tab>
			<Tab id="two" label="Plain">Label rendered from a string</Tab>
		</Tabs>
	</App>
</Story>

<Story
	name="Interactive"
	parameters={{docs: {disable: true}, controls: {disable: false}}}
	args={{variant: "lift"}}
>
	{#snippet template(args)}
		<App lang="en">
			<Tabs variant={args.variant}>
				<Tab id="one" label="Tab 1">Content of the first tab</Tab>
				<Tab id="two" label="Tab 2">Content of the second tab</Tab>
			</Tabs>
		</App>
	{/snippet}
</Story>
