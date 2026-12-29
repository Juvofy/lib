<script module>
	import Favorite from "@material-symbols/svg-400/rounded/favorite.svg?icon";
	import Home from "@material-symbols/svg-400/rounded/home.svg?icon";
	import {defineMeta} from "@storybook/addon-svelte-csf";
	import App from "../App.svelte";

	const {Story} = defineMeta({
		title: "AOT/Svg",
	});
</script>

<Story name="Icons" asChild>
	<App lang="en">
		<Home class="size-8 fill-current" />
		<Favorite class="text-error size-8 fill-current" />
		<Favorite class="text-primary size-12 fill-current" />
	</App>
</Story>
