<script module>
	import {defineMeta} from "@storybook/addon-svelte-csf";
	import Table from "@juvofy/lib/components/display/Table.svelte";
	import {tw} from "@juvofy/lib/utils/tw";
	import App from "../App.svelte";

	const columns = [
		{key: "name", label: "Name"},
		{key: "job", label: "Job"},
		{key: "color", label: "Favorite Color"},
	];

	const rows = [
		{name: "Cy Ganderton", job: "Quality Control Specialist", color: "Blue"},
		{name: "Hart Hagerty", job: "Desktop Support Technician", color: "Purple"},
		{name: "Brice Swyre", job: "Tax Accountant", color: "Red"},
	];

	const sizes = /** @type {const} */ (["xs", "sm", "md", "lg"]);

	const {Story} = defineMeta({
		title: "Display/Table",
		argTypes: {
			size: {
				control: "select",
				options: ["xs", "sm", "md", "lg", "xl"],
			},
			zebra: {control: "boolean"},
			pinRows: {control: "boolean"},
			pinCols: {control: "boolean"},
		},
	});
</script>

<Story name="Data" asChild>
	<App lang="en">
		<Table {columns} {rows} />
	</App>
</Story>

<Story name="Zebra" asChild>
	<App lang="en">
		<Table {columns} {rows} zebra />
	</App>
</Story>

<Story name="Sizes" asChild>
	<App lang="en">
		<div class="flex flex-col gap-6">
			{#each sizes as size (size)}
				<Table {size} {columns} rows={rows.slice(0, 2)} />
			{/each}
		</div>
	</App>
</Story>

<Story name="Pinned rows and columns" asChild>
	<App lang="en">
		<Table pinRows pinCols {columns} rows={[...rows, ...rows, ...rows]} wrapper={{class: tw("h-40")}} />
	</App>
</Story>

<Story name="Custom markup" asChild>
	<App lang="en">
		<Table size="sm">
			<thead>
				<tr>
					<th></th>
					<th>Name</th>
					<th>Job</th>
				</tr>
			</thead>
			<tbody>
				<tr class="hover:bg-base-300">
					<th>1</th>
					<td>Cy Ganderton</td>
					<td>Quality Control Specialist</td>
				</tr>
				<tr class="bg-base-200">
					<th>2</th>
					<td>Hart Hagerty</td>
					<td>Desktop Support Technician</td>
				</tr>
			</tbody>
		</Table>
	</App>
</Story>

<Story
	name="Interactive"
	parameters={{docs: {disable: true}, controls: {disable: false}}}
	args={{size: "md", zebra: true, pinRows: false, pinCols: false}}
>
	{#snippet template(args)}
		<App lang="en">
			<Table
				{columns}
				{rows}
				size={args.size}
				zebra={args.zebra}
				pinRows={args.pinRows}
				pinCols={args.pinCols}
			/>
		</App>
	{/snippet}
</Story>
