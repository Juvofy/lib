<script module>
	import Close from "@material-symbols/svg-400/rounded/close.svg?icon";
	import DarkMode from "@material-symbols/svg-400/rounded/dark_mode.svg?icon";
	import LightMode from "@material-symbols/svg-400/rounded/light_mode.svg?icon";
	import Menu from "@material-symbols/svg-400/rounded/menu.svg?icon";
	import {defineMeta} from "@storybook/addon-svelte-csf";
	import Swap from "@juvofy/lib/components/actions/Swap.svelte";
	import App from "../App.svelte";

	const {Story} = defineMeta({
		title: "Actions/Swap",
		argTypes: {
			effect: {control: "select", options: [undefined, "rotate", "flip"]},
			active: {control: "boolean"},
		},
	});
</script>

<script lang="ts">
	let boundActive = $state(false);
</script>

<Story name="Text" asChild>
	<App lang="en">
		<Swap>
			{#snippet on()}ON{/snippet}
			{#snippet off()}OFF{/snippet}
		</Swap>
	</App>
</Story>

<Story name="Effects" asChild>
	<App lang="en">
		<div class="flex gap-4">
			<Swap effect="rotate">
				{#snippet on()}<LightMode class="size-10 fill-current" />{/snippet}
				{#snippet off()}<DarkMode class="size-10 fill-current" />{/snippet}
			</Swap>
			<Swap effect="rotate">
				{#snippet on()}<Close class="size-10 fill-current" />{/snippet}
				{#snippet off()}<Menu class="size-10 fill-current" />{/snippet}
			</Swap>
			<Swap effect="flip" class="text-6xl">
				{#snippet on()}😈{/snippet}
				{#snippet off()}😇{/snippet}
			</Swap>
		</div>
	</App>
</Story>

<Story name="Initially on" asChild>
	<App lang="en">
		<Swap active>
			{#snippet on()}ON{/snippet}
			{#snippet off()}OFF{/snippet}
		</Swap>
	</App>
</Story>

<Story name="Bound state" asChild>
	<App lang="en">
		<div class="flex items-center gap-4">
			<Swap effect="rotate" bind:active={boundActive}>
				{#snippet on()}<LightMode class="size-10 fill-current" />{/snippet}
				{#snippet off()}<DarkMode class="size-10 fill-current" />{/snippet}
			</Swap>
			<span>{boundActive ? "Light" : "Dark"} mode</span>
		</div>
	</App>
</Story>

<Story name="Indeterminate" asChild>
	<App lang="en">
		<Swap undetermined>
			{#snippet on()}ON{/snippet}
			{#snippet off()}OFF{/snippet}
			{#snippet indeterminate()}INDETERMINATE{/snippet}
		</Swap>
	</App>
</Story>

<Story
	name="Interactive"
	parameters={{docs: {disable: true}, controls: {disable: false}}}
	args={{effect: "rotate", active: false}}
>
	{#snippet template(args)}
		<App lang="en">
			<Swap effect={args.effect} active={args.active}>
				{#snippet on()}<LightMode class="size-10 fill-current" />{/snippet}
				{#snippet off()}<DarkMode class="size-10 fill-current" />{/snippet}
			</Swap>
		</App>
	{/snippet}
</Story>
