<script lang="ts">
	import Field from "@juvofy/lib/components/controls/Field.svelte";
	import Kbd from "@juvofy/lib/components/display/Kbd.svelte";
	import Menu from "@juvofy/lib/components/navigation/Menu.svelte";
	import MenuItem from "@juvofy/lib/components/navigation/MenuItem.svelte";
	import {siteData} from "./data";
	import {navigate} from "./router.svelte";

	let query = $state("");
	let active = $state(0);
	let input = $state<HTMLInputElement>();

	const results = $derived.by(() => {
		const q = query.trim().toLowerCase();
		if (!q) {
			return [];
		}
		return siteData.search
			.map(entry => {
				const title = entry.title.toLowerCase();
				const score = title.startsWith(q)
					? 3
					: title.includes(q)
						? 2
						: entry.keywords.toLowerCase().includes(q)
							? 1
							: 0;
				return {entry, score};
			})
			.filter(r => r.score > 0)
			.sort((a, b) => b.score - a.score)
			.slice(0, 10)
			.map(r => r.entry);
	});

	function go(path: string) {
		query = "";
		input?.blur();
		navigate(path);
	}

	function onkeydown(event: KeyboardEvent) {
		if (event.key === "ArrowDown") {
			active = Math.min(active + 1, results.length - 1);
			event.preventDefault();
		} else if (event.key === "ArrowUp") {
			active = Math.max(active - 1, 0);
			event.preventDefault();
		} else if (event.key === "Enter") {
			const result = results[active];
			if (result) {
				go(result.href);
			}
		} else if (event.key === "Escape") {
			query = "";
		}
	}
</script>

<svelte:window
	onkeydown={event => {
		if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
			event.preventDefault();
			input?.focus();
		}
	}}
/>

<div class="relative hidden w-full max-w-xs sm:block">
	<Field
		bind:input
		bind:value={query}
		oninput={() => (active = 0)}
		{onkeydown}
		type="search"
		size="sm"
		hint={false}
		class="w-full"
		placeholder="Search"
		aria-label="Search"
	>
		<Kbd size="sm">Ctrl</Kbd><Kbd size="sm">K</Kbd>
	</Field>
	{#if results.length}
		<Menu class="bg-base-200 rounded-box absolute top-10 z-50 w-full shadow-2xl">
			{#each results as result, index (result.href)}
				<!-- mousedown bubbles from the item's button; it fires before the input blurs -->
				<MenuItem active={index === active} onmousedown={() => go(result.href)}>
					<span class="grow text-left">{result.title}</span>
					<span class="text-xs opacity-50">{result.group}</span>
				</MenuItem>
			{/each}
		</Menu>
	{/if}
</div>
