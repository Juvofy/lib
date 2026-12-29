<script module>
	import {defineMeta} from "@storybook/addon-svelte-csf";
	import App from "../App.svelte";
	import Code from "../utils/sleep.ts?shiki";

	const {Story} = defineMeta({
		title: "AOT/Shiki",
	});
</script>

<Story name="Highlighted file" asChild>
	<App lang="en">
		<Code class="bg-neutral text-neutral-content rounded-box" />
	</App>
</Story>
