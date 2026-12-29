<script module>
	import {defineMeta} from "@storybook/addon-svelte-csf";
	import Button from "@juvofy/lib/components/actions/Button.svelte";
	import Toast from "@juvofy/lib/components/feedback/Toast.svelte";
	import App from "../App.svelte";

	const {Story} = defineMeta({
		title: "Feedback/Toast",
		argTypes: {
			variant: {
				control: "select",
				options: [undefined, "warning", "success", "info", "error"],
			},
			text: {control: "text"},
			placement: {control: "select", options: [undefined, "top", "middle", "bottom"]},
			align: {control: "select", options: [undefined, "start", "center", "end"]},
		},
	});
</script>

<script lang="ts">
	let variantsToast = $state<Toast>({addToQueue() {}});
	let placementToast = $state<Toast>({addToQueue() {}});
	let interactiveToast = $state<Toast>({addToQueue() {}});
</script>

<Story name="Variants" asChild>
	<App lang="en">
		<div class="flex flex-wrap gap-2">
			<Button
				onclick={() => variantsToast.addToQueue({text: "Success!", variant: "success"})}
				variant="success"
				class="w-fit">Success</Button
			>
			<Button
				onclick={() => variantsToast.addToQueue({text: "Warning!", variant: "warning"})}
				variant="warning"
				class="w-fit">Warning</Button
			>
			<Button
				onclick={() => variantsToast.addToQueue({text: "Error!", variant: "error"})}
				variant="error"
				class="w-fit">Error</Button
			>
			<Button
				onclick={() => variantsToast.addToQueue({text: "Info!", variant: "info"})}
				variant="info"
				class="w-fit">Info</Button
			>
		</div>
		<Toast bind:this={variantsToast} />
	</App>
</Story>

<Story name="Placement" asChild>
	<App lang="en">
		<Button
			onclick={() =>
				placementToast.addToQueue({text: "Saved to the top left", variant: "success"}, 5000)}
			class="w-fit">Show top-left toast</Button
		>
		<Toast bind:this={placementToast} placement="top" align="start" />
	</App>
</Story>

<Story
	name="Interactive"
	parameters={{docs: {disable: true}, controls: {disable: false}}}
	args={{variant: "success", text: "Hello!"}}
>
	{#snippet template(args)}
		<Button
			onclick={() => interactiveToast.addToQueue({text: args.text, variant: args.variant})}
			variant="primary"
			class="w-fit"
		>
			Show toast
		</Button>
		<Toast bind:this={interactiveToast} placement={args.placement} align={args.align} />
	{/snippet}
</Story>
