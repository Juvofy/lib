<script module>
	import {defineMeta} from "@storybook/addon-svelte-csf";
	import FileUploader from "@juvofy/lib/components/controls/FileUploader.svelte";
	import App from "../App.svelte";

	const {Story} = defineMeta({
		title: "Controls/FileUploader",
		argTypes: {
			accepts: {control: "text"},
		},
	});
</script>

<script lang="ts">
	let files = $state<File[]>([]);
</script>

<Story name="Basic" asChild>
	<App lang="en">
		<FileUploader />
	</App>
</Story>

<Story name="Images only" asChild>
	<App lang="en">
		<FileUploader accepts="image/*" />
	</App>
</Story>

<Story name="Specific extensions" asChild>
	<App lang="en">
		<FileUploader accepts={[".pdf", ".docx"]} name="documents" />
	</App>
</Story>

<Story name="Bound files" asChild>
	<App lang="en">
		<FileUploader bind:files />
		<span>{files.length} file(s) selected</span>
	</App>
</Story>

<Story
	name="Interactive"
	parameters={{docs: {disable: true}, controls: {disable: false}}}
	args={{accepts: ""}}
>
	{#snippet template(args)}
		<App lang="en">
			<FileUploader accepts={args.accepts || undefined} />
		</App>
	{/snippet}
</Story>
