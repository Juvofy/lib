<script lang="ts" module>
	import type {HTMLAttributes, HTMLTableAttributes} from "svelte/elements";
	import {tw} from "@juvofy/lib/utils/tw";

	const sizes = tw.prefixed("table-xs", "table-sm", "table-md", "table-lg", "table-xl");

	export interface Column {
		key: string;
		label: string;
	}

	export interface Props extends HTMLTableAttributes {
		size?: tw.InferPrefixed<typeof sizes>;
		zebra?: boolean;
		pinRows?: boolean;
		pinCols?: boolean;
		/** Data mode: column definitions rendered as the table head. */
		columns?: Column[];
		/** Data mode: one object per row, read by `columns[].key`. */
		rows?: Record<string, unknown>[];
		/** Props for the scroll wrapper `div.overflow-x-auto`. */
		wrapper?: HTMLAttributes<HTMLDivElement>;
	}
</script>

<script lang="ts">
	const {
		size,
		zebra,
		pinRows,
		pinCols,
		columns,
		rows = [],
		wrapper,
		class: customClass,
		children,
		...props
	}: Props = $props();
</script>

<div {...wrapper} class={["overflow-x-auto", wrapper?.class]}>
	<table
		{...props}
		class={[
			customClass,
			"table",
			sizes(size),
			zebra && "table-zebra",
			pinRows && "table-pin-rows",
			pinCols && "table-pin-cols",
		]}
	>
		{#if columns}
			<thead>
				<tr>
					{#each columns as column (column.key)}
						<th>{column.label}</th>
					{/each}
				</tr>
			</thead>
			<tbody>
				{#each rows as row, index (index)}
					<tr>
						{#each columns as column (column.key)}
							<td>{row[column.key] ?? ""}</td>
						{/each}
					</tr>
				{/each}
			</tbody>
		{/if}
		{@render children?.()}
	</table>
</div>
