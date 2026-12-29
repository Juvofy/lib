<script module>
	import {defineMeta} from "@storybook/addon-svelte-csf";
	import Button from "@juvofy/lib/components/actions/Button.svelte";
	import Modal from "@juvofy/lib/components/actions/Modal.svelte";
	import App from "../App.svelte";

	const {Story} = defineMeta({
		title: "Actions/Modal",
		argTypes: {
			placement: {control: "select", options: [undefined, "top", "middle", "bottom", "start", "end"]},
			closeOnBackdrop: {control: "boolean"},
			title: {control: "text"},
		},
	});
</script>

<script lang="ts">
	let basicOpen = $state(false);
	let actionsOpen = $state(false);
	let bottomOpen = $state(false);
	let placementOpen = $state(false);
	let placement = $state<"top" | "middle" | "bottom" | "start" | "end">("middle");
	let richOpen = $state(false);
	let interactiveOpen = $state(false);
</script>

<Story name="Basic" asChild>
	<App lang="en">
		<Button onclick={() => (basicOpen = true)}>Open modal</Button>
		<Modal bind:open={basicOpen} title="Hello!">
			<p class="py-4">Press ESC key or click outside to close</p>
		</Modal>
	</App>
</Story>

<Story name="Actions" asChild>
	<App lang="en">
		<Button onclick={() => (actionsOpen = true)}>Open modal</Button>
		<Modal bind:open={actionsOpen} title="Confirm" closeOnBackdrop={false}>
			<p class="py-4">Clicking outside won't close this modal.</p>
			{#snippet actions()}
				<Button onclick={() => (actionsOpen = false)}>Cancel</Button>
				<Button variant="primary" onclick={() => (actionsOpen = false)}>OK</Button>
			{/snippet}
		</Modal>
	</App>
</Story>

<Story name="Bottom" asChild>
	<App lang="en">
		<Button onclick={() => (bottomOpen = true)}>Open modal</Button>
		<Modal bind:open={bottomOpen} title="Bottom sheet" placement="bottom" class="sm:modal-middle">
			<p class="py-4">Bottom on mobile, middle on desktop.</p>
		</Modal>
	</App>
</Story>

<Story name="Placements" asChild>
	<App lang="en">
		<div class="flex flex-wrap gap-2">
			{#each ["top", "middle", "bottom", "start", "end"] as const as value (value)}
				<Button
					onclick={() => {
						placement = value;
						placementOpen = true;
					}}
				>
					{value}
				</Button>
			{/each}
		</div>
		<Modal bind:open={placementOpen} title="Placement: {placement}" {placement}>
			<p class="py-4">The modal box is aligned to the {placement} of the screen.</p>
		</Modal>
	</App>
</Story>

<Story name="Custom title" asChild>
	<App lang="en">
		<Button onclick={() => (richOpen = true)}>Open modal</Button>
		<Modal bind:open={richOpen}>
			{#snippet title()}
				<h3 class="text-primary text-lg font-bold">Custom <em>title</em></h3>
			{/snippet}
			<p class="py-4">The title can be any snippet instead of a plain string.</p>
			{#snippet actions()}
				<Button variant="primary" onclick={() => (richOpen = false)}>Got it</Button>
			{/snippet}
		</Modal>
	</App>
</Story>

<Story
	name="Interactive"
	parameters={{docs: {disable: true}, controls: {disable: false}}}
	args={{placement: "middle", closeOnBackdrop: true, title: "Hello!"}}
>
	{#snippet template(args)}
		<App lang="en">
			<Button onclick={() => (interactiveOpen = true)}>Open modal</Button>
			<Modal
				bind:open={interactiveOpen}
				title={args.title}
				placement={args.placement}
				closeOnBackdrop={args.closeOnBackdrop}
			>
				<p class="py-4">Modal content</p>
			</Modal>
		</App>
	{/snippet}
</Story>
