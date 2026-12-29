<script module>
	import {defineMeta} from "@storybook/addon-svelte-csf";
	import FileTree from "@juvofy/lib/components/display/FileTree.svelte";
	import App from "../App.svelte";

	const files = [
		{name: "README.md"},
		{name: "package.json"},
		{
			name: "src",
			content: [{name: "index.ts"}, {name: "App.svelte"}, {name: "styles.css"}],
		},
		{name: "logo.svg"},
	];

	const {Story} = defineMeta({
		title: "Display/FileTree",
		argTypes: {
			content: {control: "object"},
		},
	});
</script>

<Story name="Basic" asChild>
	<App lang="en">
		<FileTree
			content={[
				{name: "resume.pdf"},
				{
					name: "My Files",
					content: [
						{name: "Project-final.svg"},
						{name: "Project-final-2.jpg"},
						{
							name: "Images",
							content: [
								{name: "Screenshot1.png"},
								{name: "Screenshot2.png"},
								{name: "Others", content: [{name: "Screenshot3.png"}]},
							],
						},
					],
				},
				{name: "reports-final-2.pdf"},
			]}
		/>
	</App>
</Story>

<Story name="File Icons" asChild>
	<App lang="en">
		<FileTree
			content={[
				{name: "report.pdf"},
				{name: "budget.xlsx"},
				{name: "notes.md"},
				{name: "photo.jpg"},
				{name: "trailer.mp4"},
				{name: "song.mp3"},
				{name: "backup.zip"},
				{name: "config.json"},
				{name: "deploy.sh"},
				{name: "unknown.xyz"},
			]}
		/>
	</App>
</Story>

<Story name="Clickable Files" asChild>
	<App lang="en">
		<FileTree
			content={[
				{name: "index.ts", onclick: () => alert("Opened index.ts")},
				{name: "styles.css", onclick: () => alert("Opened styles.css")},
			]}
		/>
	</App>
</Story>

<Story
	name="Interactive"
	parameters={{docs: {disable: true}, controls: {disable: false}}}
	args={{content: files}}
>
	{#snippet template(args)}
		<App lang="en">
			<FileTree content={args.content} />
		</App>
	{/snippet}
</Story>
