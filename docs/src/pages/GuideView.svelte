<script lang="ts">
	import OpenInNew from "@material-symbols/svg-400/rounded/open_in_new.svg?icon";
	import Button from "@juvofy/lib/components/actions/Button.svelte";
	import Alert from "@juvofy/lib/components/feedback/Alert.svelte";
	import type {GuidePage} from "../lib/data";
	import {fixLinks} from "../lib/router.svelte";
	import Toc from "../lib/Toc.svelte";

	const {page}: {page: GuidePage} = $props();
</script>

<div class="flex justify-between gap-10">
	<article class="prose prose-sm md:prose-base w-full max-w-4xl grow pt-10">
		<div class="not-prose flex flex-wrap items-start gap-2">
			<h1 class="grow text-3xl font-extrabold md:text-4xl">{page.title}</h1>
			{#if page.daisyUrl}
				<Button
					type="link"
					size="sm"
					decoration="ghost"
					href={page.daisyUrl}
					target="_blank"
					rel="noopener"
				>
					daisyui.com <OpenInNew class="size-3.5 fill-current" />
				</Button>
			{/if}
		</div>
		{#if page.daisyUrl}
			<Alert variant="info" decoration="soft" class="not-prose my-6 text-sm">
				This page is imported from the daisyUI documentation (via the docs/daisyui submodule).
				Everything here applies to Juvofy Lib, because the library ships daisyUI through its
				app.tw.css.
			</Alert>
		{/if}
		{#if page.desc}
			<p class="lead">{page.desc}</p>
		{/if}
		<div {@attach fixLinks}>
			{@html page.html}
		</div>
	</article>
	<Toc entries={page.toc} />
</div>
