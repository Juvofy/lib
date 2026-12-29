<script module>
	import {defineMeta} from "@storybook/addon-svelte-csf";
	import Button from "@juvofy/lib/components/actions/Button.svelte";
	import SpeedDial from "@juvofy/lib/components/actions/SpeedDial.svelte";
	import App from "../App.svelte";

	const {Story} = defineMeta({
		title: "Actions/SpeedDial",
		argTypes: {label: {control: "text"}},
	});
</script>

<Story name="Basic" asChild>
	<App lang="en">
		<div class="relative h-64 w-full">
			<SpeedDial class="absolute">
				<Button shape="circle" size="lg">A</Button>
				<Button shape="circle" size="lg">B</Button>
				<Button shape="circle" size="lg">C</Button>
			</SpeedDial>
		</div>
	</App>
</Story>

<Story name="Colors" asChild>
	<App lang="en">
		<div class="relative h-64 w-full">
			<SpeedDial class="absolute">
				<Button shape="circle" size="lg" variant="secondary">1</Button>
				<Button shape="circle" size="lg" variant="accent">2</Button>
				<Button shape="circle" size="lg" variant="success">3</Button>
			</SpeedDial>
		</div>
	</App>
</Story>

<Story name="Custom label" asChild>
	<App lang="en">
		<div class="relative h-64 w-full">
			<SpeedDial class="absolute" label="Create new">
				<Button shape="circle" size="lg">D</Button>
				<Button shape="circle" size="lg">F</Button>
			</SpeedDial>
		</div>
	</App>
</Story>

<Story name="With labels" asChild>
	<App lang="en">
		<div class="relative h-64 w-full">
			<SpeedDial class="absolute">
				<div>New file <Button shape="circle" size="lg">F</Button></div>
				<div>New folder <Button shape="circle" size="lg">D</Button></div>
			</SpeedDial>
		</div>
	</App>
</Story>

<Story
	name="Interactive"
	parameters={{docs: {disable: true}, controls: {disable: false}}}
	args={{label: "Create"}}
>
	{#snippet template(args)}
		<App lang="en">
			<div class="relative h-64 w-full">
				<SpeedDial class="absolute" label={args.label}>
					<Button shape="circle" size="lg" variant="secondary">1</Button>
					<Button shape="circle" size="lg" variant="accent">2</Button>
				</SpeedDial>
			</div>
		</App>
	{/snippet}
</Story>
