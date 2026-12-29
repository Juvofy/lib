<script module>
	import {defineMeta} from "@storybook/addon-svelte-csf";
	import Button from "@juvofy/lib/components/actions/Button.svelte";
	import Field from "@juvofy/lib/components/controls/Field.svelte";
	import Join from "@juvofy/lib/components/layout/Join.svelte";
	import App from "../App.svelte";

	const {Story} = defineMeta({
		title: "Layout/Join",
		argTypes: {
			direction: {control: "radio", options: ["horizontal", "vertical"]},
		},
	});
</script>

<Story name="Horizontal" asChild>
	<App lang="en">
		<Join>
			<Button class="join-item">Button</Button>
			<Button class="join-item">Button</Button>
			<Button class="join-item">Button</Button>
		</Join>
	</App>
</Story>

<Story name="Vertical" asChild>
	<App lang="en">
		<Join direction="vertical">
			<Button class="join-item">Button</Button>
			<Button class="join-item">Button</Button>
			<Button class="join-item">Button</Button>
		</Join>
	</App>
</Story>

<Story name="Input group" asChild>
	<App lang="en">
		<Join>
			<Field type="email" placeholder="Email" hint={false} class="join-item" />
			<Button variant="primary" class="join-item">Subscribe</Button>
		</Join>
	</App>
</Story>

<Story name="Radio group" asChild>
	<App lang="en">
		<Join>
			<input class="join-item btn" type="radio" name="join-options" aria-label="Day" checked />
			<input class="join-item btn" type="radio" name="join-options" aria-label="Week" />
			<input class="join-item btn" type="radio" name="join-options" aria-label="Month" />
		</Join>
	</App>
</Story>

<Story name="Colored items" asChild>
	<App lang="en">
		<Join>
			<Button variant="primary" class="join-item">Primary</Button>
			<Button variant="secondary" class="join-item">Secondary</Button>
			<Button variant="accent" class="join-item">Accent</Button>
		</Join>
	</App>
</Story>

<Story
	name="Interactive"
	parameters={{docs: {disable: true}, controls: {disable: false}}}
	args={{direction: "horizontal"}}
>
	{#snippet template(args)}
		<App lang="en">
			<Join direction={args.direction}>
				<Button class="join-item">Button</Button>
				<Button class="join-item">Button</Button>
				<Button class="join-item">Button</Button>
			</Join>
		</App>
	{/snippet}
</Story>
