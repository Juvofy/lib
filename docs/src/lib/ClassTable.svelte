<script lang="ts">
	import Badge from "@juvofy/lib/components/display/Badge.svelte";
	import Table from "@juvofy/lib/components/display/Table.svelte";
	import {tw} from "@juvofy/lib/utils/tw";
	import type {ClassName} from "./data";

	const {classnames}: {classnames: ClassName[]} = $props();
	const hasJuvofy = $derived(classnames.some(c => c.juvofy));
</script>

<Table
	size="xs"
	pinRows
	class="md:table-sm w-full"
	wrapper={{class: tw("not-prose relative mt-6 mb-10 max-h-[28rem]")}}
>
	<thead>
		<tr class="border-b-0">
			<th class="bg-base-200 rounded-s-box lg:py-3">Class name</th>
			<th class="bg-base-200 lg:py-3">Type</th>
			{#if hasJuvofy}
				<th class="bg-base-200 lg:py-3">Juvofy Lib</th>
			{/if}
			<th class="bg-base-200 rounded-e-box lg:py-3"></th>
		</tr>
	</thead>
	<tbody>
		{#each classnames as row, index (index)}
			<tr class="hover:bg-base-200/50">
				<th class="font-mono font-normal">{row.class}</th>
				<td>
					<Badge
						size="sm"
						variant={row.type === "component" ? "primary" : undefined}
						decoration={row.type === "component" ? "soft" : undefined}>{row.type}</Badge
					>
				</td>
				{#if hasJuvofy}
					<td>
						{#if row.juvofy}
							<code class="text-success font-mono text-xs whitespace-nowrap"
								>{row.juvofy}</code
							>
						{/if}
					</td>
				{/if}
				<td class="text-base-content/70 text-xs">{row.desc}</td>
			</tr>
		{/each}
	</tbody>
</Table>
