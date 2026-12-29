<script module>
	import {defineMeta} from "@storybook/addon-svelte-csf";
	import Select from "@juvofy/lib/components/controls/Select.svelte";
	import App from "../App.svelte";

	const {Story} = defineMeta({
		title: "Controls/Select",
		argTypes: {
			variant: {
				control: "select",
				options: [
					undefined,
					"primary",
					"secondary",
					"warning",
					"success",
					"accent",
					"info",
					"neutral",
					"error",
				],
			},
			size: {control: "select", options: ["xs", "sm", "md", "lg", "xl"]},
			decoration: {control: "select", options: [undefined, "ghost"]},
			placeholder: {control: "text"},
			disabled: {control: "boolean"},
		},
	});
</script>

<script lang="ts">
	let browser = $state<string>();
</script>

<Story name="Variants" asChild>
	<App lang="en">
		<div class="flex flex-col gap-2">
			<Select
				variant="primary"
				placeholder="Primary"
				options={{svelte: "Svelte", vue: "Vue", react: "React"}}
			/>
			<Select
				variant="secondary"
				placeholder="Secondary"
				options={{svelte: "Svelte", vue: "Vue", react: "React"}}
			/>
			<Select
				variant="accent"
				placeholder="Accent"
				options={{svelte: "Svelte", vue: "Vue", react: "React"}}
			/>
			<Select
				variant="info"
				placeholder="Info"
				options={{svelte: "Svelte", vue: "Vue", react: "React"}}
			/>
			<Select
				variant="success"
				placeholder="Success"
				options={{svelte: "Svelte", vue: "Vue", react: "React"}}
			/>
			<Select
				variant="warning"
				placeholder="Warning"
				options={{svelte: "Svelte", vue: "Vue", react: "React"}}
			/>
			<Select
				variant="error"
				placeholder="Error"
				options={{svelte: "Svelte", vue: "Vue", react: "React"}}
			/>
			<Select
				decoration="ghost"
				placeholder="Ghost"
				options={{svelte: "Svelte", vue: "Vue", react: "React"}}
			/>
		</div>
	</App>
</Story>

<Story name="Sizes" asChild>
	<App lang="en">
		<div class="flex flex-col gap-2">
			<Select size="xs" placeholder="Xsmall" options={{a: "Option A", b: "Option B"}} />
			<Select size="sm" placeholder="Small" options={{a: "Option A", b: "Option B"}} />
			<Select size="md" placeholder="Medium" options={{a: "Option A", b: "Option B"}} />
			<Select size="lg" placeholder="Large" options={{a: "Option A", b: "Option B"}} />
			<Select size="xl" placeholder="Xlarge" options={{a: "Option A", b: "Option B"}} />
		</div>
	</App>
</Story>

<Story name="Options and children" asChild>
	<App lang="en">
		<div class="flex flex-col gap-2">
			<Select
				placeholder="Pick a browser"
				bind:value={browser}
				options={[
					{value: "chrome", label: "Chrome"},
					{value: "firefox", label: "Firefox"},
					{value: "safari", label: "Safari", disabled: true},
				]}
			/>
			<p>Selected: {browser ?? "none"}</p>
			<Select value="dark">
				<option value="light">Light</option>
				<option value="dark">Dark</option>
			</Select>
		</div>
	</App>
</Story>

<Story name="Disabled" asChild>
	<App lang="en">
		<Select disabled placeholder="Disabled" options={{a: "Option A", b: "Option B"}} />
	</App>
</Story>

<Story
	name="Interactive"
	parameters={{docs: {disable: true}, controls: {disable: false}}}
	args={{
		variant: "primary",
		size: "md",
		decoration: undefined,
		placeholder: "Pick a color",
		disabled: false,
	}}
>
	{#snippet template(args)}
		<App lang="en">
			<Select
				variant={args.variant}
				size={args.size}
				decoration={args.decoration}
				placeholder={args.placeholder}
				disabled={args.disabled}
				options={{red: "Red", green: "Green", blue: "Blue"}}
			/>
		</App>
	{/snippet}
</Story>
