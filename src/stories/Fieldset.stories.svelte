<script module>
	import {defineMeta} from "@storybook/addon-svelte-csf";
	import Button from "@juvofy/lib/components/actions/Button.svelte";
	import Checkbox from "@juvofy/lib/components/controls/Checkbox.svelte";
	import Field from "@juvofy/lib/components/controls/Field.svelte";
	import Fieldset from "@juvofy/lib/components/controls/Fieldset.svelte";
	import Label from "@juvofy/lib/components/controls/Label.svelte";
	import App from "../App.svelte";

	const {Story} = defineMeta({
		title: "Controls/Fieldset",
		argTypes: {
			legend: {control: "text"},
			hint: {control: "text"},
		},
	});
</script>

<Story name="Basic" asChild>
	<App lang="en">
		<Fieldset legend="What is your name?" hint="Optional">
			<Field placeholder="Type here" />
		</Fieldset>
	</App>
</Story>

<Story name="Login form" asChild>
	<App lang="en">
		<Fieldset legend="Login" class="rounded-box border-base-300 bg-base-200 w-xs border p-4">
			<Label text="Email" for="login-email" />
			<Field id="login-email" type="email" placeholder="Email" />
			<Label text="Password" for="login-password" />
			<Field id="login-password" type="password" placeholder="Password" />
			<Button variant="neutral" class="mt-4">Login</Button>
		</Fieldset>
	</App>
</Story>

<Story name="With checkboxes" asChild>
	<App lang="en">
		<Fieldset legend="Notifications" hint="You can change this later">
			<Checkbox label="Email" checked />
			<Checkbox label="SMS" />
			<Checkbox label="Push" />
		</Fieldset>
	</App>
</Story>

<Story name="Legend only" asChild>
	<App lang="en">
		<Fieldset legend="Username">
			<Field placeholder="jane.doe" />
		</Fieldset>
	</App>
</Story>

<Story name="Disabled" asChild>
	<App lang="en">
		<Fieldset legend="Locked section" hint="Not editable" disabled>
			<Field placeholder="Disabled input" />
		</Fieldset>
	</App>
</Story>

<Story
	name="Interactive"
	parameters={{docs: {disable: true}, controls: {disable: false}}}
	args={{legend: "Page title", hint: "You can edit page title later on from settings"}}
>
	{#snippet template(args)}
		<App lang="en">
			<Fieldset legend={args.legend} hint={args.hint}>
				<Field placeholder="My awesome page" />
			</Fieldset>
		</App>
	{/snippet}
</Story>
