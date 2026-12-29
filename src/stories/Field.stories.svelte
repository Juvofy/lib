<script module>
	import {defineMeta} from "@storybook/addon-svelte-csf";
	import Button from "@juvofy/lib/components/actions/Button.svelte";
	import Field from "@juvofy/lib/components/controls/Field.svelte";
	import Kbd from "@juvofy/lib/components/display/Kbd.svelte";
	import App from "../App.svelte";

	const {Story} = defineMeta({
		title: "Controls/Field",
		argTypes: {
			type: {
				control: "select",
				options: ["text", "email", "password", "search", "tel", "url"],
			},
			size: {control: "select", options: ["xs", "sm", "md", "lg", "xl"]},
			placeholder: {control: "text"},
			disabled: {control: "boolean"},
			required: {control: "boolean"},
		},
	});
</script>

<script lang="ts">
	let input = $state<HTMLInputElement>();
</script>

<Story name="Email" asChild>
	<App lang="en">
		<Field type="email" placeholder="Enter your email" />
	</App>
</Story>

<Story name="Password" asChild>
	<App lang="en">
		<Field type="password" minlength={8} placeholder="At least 8 characters" />
	</App>
</Story>

<Story name="Types" asChild>
	<App lang="en">
		<div class="flex flex-col gap-2">
			<Field type="text" placeholder="Name" />
			<Field type="email" placeholder="Email" />
			<Field type="password" placeholder="Password" />
			<Field type="search" placeholder="Search" />
			<Field type="tel" placeholder="Phone number" />
			<Field type="url" placeholder="https://example.com" />
		</div>
	</App>
</Story>

<Story name="Validation" asChild>
	<App lang="en">
		<Field type="email" required placeholder="Required email" />
	</App>
</Story>

<Story name="Disabled and read-only" asChild>
	<App lang="en">
		<div class="flex flex-col gap-2">
			<Field placeholder="Disabled" disabled />
			<Field value="Read-only value" readonly />
		</div>
	</App>
</Story>

<Story name="Sizes" asChild>
	<App lang="en">
		<div class="flex flex-col gap-2">
			<Field size="xs" placeholder="Xsmall" />
			<Field size="sm" placeholder="Small" />
			<Field size="md" placeholder="Medium" />
			<Field size="lg" placeholder="Large" />
			<Field size="xl" placeholder="Xlarge" />
		</div>
	</App>
</Story>

<Story name="With suffix" asChild>
	<App lang="en">
		<Field type="search" placeholder="Search" hint={false}>
			<Kbd size="sm">Ctrl</Kbd>
			<Kbd size="sm">K</Kbd>
		</Field>
	</App>
</Story>

<Story name="Focus from code" asChild>
	<App lang="en">
		<div class="flex flex-col items-start gap-2">
			<Field bind:input placeholder="Focus me" />
			<Button onclick={() => input?.focus()}>Focus field</Button>
		</div>
	</App>
</Story>

<Story
	name="Interactive"
	parameters={{docs: {disable: true}, controls: {disable: false}}}
	args={{type: "email", size: "md", placeholder: "Enter value...", disabled: false, required: false}}
>
	{#snippet template(args)}
		<App lang="en">
			<Field
				type={args.type}
				size={args.size}
				placeholder={args.placeholder}
				disabled={args.disabled}
				required={args.required}
			/>
		</App>
	{/snippet}
</Story>
