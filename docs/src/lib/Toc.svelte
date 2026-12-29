<script lang="ts">
	import type {TocEntry} from "./data";

	const {entries}: {entries: TocEntry[]} = $props();
</script>

{#if entries.length > 1}
	<nav class="sticky top-20 hidden max-h-[calc(100vh-6rem)] w-56 shrink-0 overflow-y-auto pt-10 xl:block">
		<p class="mb-2 text-xs font-semibold opacity-50">On this page</p>
		<ul class="text-sm">
			{#each entries as entry, index (index)}
				<li>
					<a
						href="#{entry.id}"
						class={[
							"hover:text-primary block py-1 opacity-70 hover:opacity-100",
							entry.depth === 3 && "ps-3 text-xs",
							entry.depth === 1 && "mt-2 font-semibold opacity-90",
						]}>{entry.text}</a
					>
				</li>
			{/each}
		</ul>
	</nav>
{/if}
