<script lang="ts">
	import Button from "@juvofy/lib/components/actions/Button.svelte";
	import Loading from "@juvofy/lib/components/feedback/Loading.svelte";
	import Hero from "@juvofy/lib/components/layout/Hero.svelte";
	import {loadPage} from "../lib/data";
	import {href} from "../lib/router.svelte";
	import ComponentView from "./ComponentView.svelte";
	import GuideView from "./GuideView.svelte";

	const {path}: {path: string} = $props();
	const page = $derived(loadPage(path));

	function scrollToHash() {
		if (location.hash) {
			requestAnimationFrame(() =>
				document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView(),
			);
		}
	}
</script>

<svelte:head>
	{#await page then data}
		<title>{data ? `${data.title} – Juvofy Lib` : "Juvofy Lib"}</title>
	{/await}
</svelte:head>

{#if page}
	{#await page}
		<div class="flex justify-center py-24">
			<Loading size="lg" />
		</div>
	{:then data}
		<div class="contents" {@attach scrollToHash}>
			{#if data.kind === "component"}
				<ComponentView page={data} />
			{:else}
				<GuideView page={data} />
			{/if}
		</div>
	{/await}
{:else}
	<Hero class="min-h-[60vh]">
		<div class="text-center">
			<h1 class="text-5xl font-black">404</h1>
			<p class="py-4 opacity-70">This page doesn't exist.</p>
			<Button type="link" variant="primary" href={href("/docs/intro/")}>Go to docs</Button>
		</div>
	</Hero>
{/if}
