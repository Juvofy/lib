<script module>
	import Home from "@material-symbols/svg-400/rounded/home.svg?icon";
	import {defineMeta} from "@storybook/addon-svelte-csf";
	import Breadcrumbs from "@juvofy/lib/components/navigation/Breadcrumbs.svelte";
	import {tw} from "@juvofy/lib/utils/tw";
	import App from "../App.svelte";

	const sizes = tw("text-xs", "text-sm", "text-base", "text-lg");

	const {Story} = defineMeta({
		title: "Navigation/Breadcrumbs",
		argTypes: {
			class: {
				control: "select",
				options: sizes,
			},
		},
	});
</script>

<Story name="Items" asChild>
	<App lang="en">
		<Breadcrumbs
			class="text-sm"
			items={[{label: "Home", href: "#"}, {label: "Documents", href: "#"}, {label: "Add Document"}]}
		/>
	</App>
</Story>

<Story name="With icons" asChild>
	<App lang="en">
		<Breadcrumbs class="text-sm">
			<li>
				<a href="#home" class="inline-flex items-center gap-2">
					<Home class="size-4 fill-current" />
					Home
				</a>
			</li>
			<li><a href="#documents">Documents</a></li>
			<li><span>Add Document</span></li>
		</Breadcrumbs>
	</App>
</Story>

<Story name="Max width" asChild>
	<App lang="en">
		<Breadcrumbs
			class="max-w-xs text-sm"
			items={[
				{label: "Long text 1", href: "#"},
				{label: "Long text 2", href: "#"},
				{label: "Long text 3", href: "#"},
				{label: "Long text 4", href: "#"},
				{label: "Long text 5"},
			]}
		/>
	</App>
</Story>

<Story name="Text sizes" asChild>
	<App lang="en">
		<div class="flex flex-col gap-4">
			{#each tw("text-xs", "text-sm", "text-base", "text-lg") as size (size)}
				<Breadcrumbs
					class={size}
					items={[{label: "Home", href: "#"}, {label: "Documents", href: "#"}, {label: size}]}
				/>
			{/each}
		</div>
	</App>
</Story>

<Story
	name="Interactive"
	parameters={{docs: {disable: true}, controls: {disable: false}}}
	args={{class: sizes[1]}}
>
	{#snippet template(args)}
		<App lang="en">
			<Breadcrumbs
				class={args.class}
				items={[
					{label: "Home", href: "#"},
					{label: "Documents", href: "#"},
					{label: "Add Document"},
				]}
			/>
		</App>
	{/snippet}
</Story>
