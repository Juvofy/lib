<script lang="ts">
	import Badge from "@juvofy/lib/components/display/Badge.svelte";
	import Card from "@juvofy/lib/components/display/Card.svelte";
	import {siteData} from "../lib/data";
	import {href} from "../lib/router.svelte";

	const groups = $derived(
		siteData.nav.filter(g =>
			g.items.some(i => i.href.startsWith("/components/") || i.href.startsWith("/juvofy/")),
		),
	);
</script>

<svelte:head><title>Components – Juvofy Lib</title></svelte:head>

<div class="max-w-6xl pt-10">
	<h1 class="text-3xl font-extrabold md:text-4xl">Components</h1>
	<p class="mt-2 max-w-2xl opacity-70">
		Every daisyUI component, documented for Juvofy Lib. Most have a typed Svelte component, named on the
		card; all of them can be used with plain daisyUI classes.
	</p>
	{#each groups as group (group.name)}
		<h2 class="mt-10 mb-4 text-xl font-bold">{group.name}</h2>
		<div class="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
			{#each group.items as item (item.href)}
				<a href={href(item.href)} class="rounded-box block">
					<Card
						size="sm"
						class="bg-base-200 hover:bg-base-300 border-base-content/5 h-full border transition-colors"
					>
						<div class="flex items-center gap-2">
							<h3 class="card-title grow text-base">{item.name}</h3>
							{#if item.badge}
								<Badge size="xs" variant="primary" decoration="soft">{item.badge}</Badge>
							{/if}
						</div>
						{#if item.juvofy?.length}
							<p class="font-mono text-xs opacity-70">
								{item.juvofy.map(name => `<${name}>`).join(" ")}
							</p>
						{:else}
							<p class="text-xs opacity-50">daisyUI classes</p>
						{/if}
					</Card>
				</a>
			{/each}
		</div>
	{/each}
</div>
