<script module>
	import {defineMeta} from "@storybook/addon-svelte-csf";
	import Label from "@juvofy/lib/components/controls/Label.svelte";
	import Select from "@juvofy/lib/components/controls/Select.svelte";
	import App from "../App.svelte";

	const {Story} = defineMeta({
		title: "Controls/Label",
		argTypes: {
			text: {control: "text"},
			floating: {control: "boolean"},
		},
	});
</script>

<Story name="Inline" asChild>
	<App lang="en">
		<div class="flex flex-col gap-2">
			<Label text="Website">
				<input type="url" class="input" placeholder="https://example.com" />
			</Label>
			<Label text="Type">
				<Select>
					<option>Personal</option>
					<option>Business</option>
				</Select>
			</Label>
		</div>
	</App>
</Story>

<Story name="Floating" asChild>
	<App lang="en">
		<div class="flex flex-col gap-4">
			<Label floating text="Your Email">
				<input type="email" class="input input-md" placeholder="mail@site.com" />
			</Label>
			<Label floating text="Small">
				<input type="text" class="input input-sm" placeholder="Small" />
			</Label>
			<Label floating text="Large">
				<input type="text" class="input input-lg" placeholder="Large" />
			</Label>
		</div>
	</App>
</Story>

<Story name="With select" asChild>
	<App lang="en">
		<Label floating text="Country">
			<Select placeholder="Country">
				<option>Czechia</option>
				<option>Slovakia</option>
			</Select>
		</Label>
	</App>
</Story>

<Story
	name="Interactive"
	parameters={{docs: {disable: true}, controls: {disable: false}}}
	args={{text: "Your Email", floating: true}}
>
	{#snippet template(args)}
		<App lang="en">
			<Label text={args.text} floating={args.floating}>
				<input type="email" class="input" placeholder="mail@site.com" />
			</Label>
		</App>
	{/snippet}
</Story>
