<script module>
	import {defineMeta} from "@storybook/addon-svelte-csf";
	import Button from "@juvofy/lib/components/actions/Button.svelte";
	import List from "@juvofy/lib/components/display/List.svelte";
	import ListRow from "@juvofy/lib/components/display/ListRow.svelte";
	import App from "../App.svelte";

	const {Story} = defineMeta({
		title: "Display/List",
		argTypes: {
			heading: {control: "text"},
		},
	});

	const songs = [
		{img: "1@94.webp", name: "Dio Lupa", song: "Remaining Reason"},
		{img: "4@94.webp", name: "Ellie Beilish", song: "Bears of a fever"},
		{img: "3@94.webp", name: "Sabrino Gardener", song: "Cappuccino"},
	];
</script>

<Story name="Basic" asChild>
	<App lang="en">
		<List class="bg-base-100 rounded-box shadow-md">
			<li class="p-4 pb-2 text-xs tracking-wide opacity-60">Most played songs this week</li>
			{#each songs as s (s.name)}
				<ListRow>
					<div>
						<img
							class="rounded-box size-10"
							src="https://img.daisyui.com/images/profile/demo/{s.img}"
							alt=""
						/>
					</div>
					<div>
						<div>{s.name}</div>
						<div class="text-xs font-semibold uppercase opacity-60">{s.song}</div>
					</div>
					<Button shape="square" decoration="ghost" aria-label="Play">▶</Button>
				</ListRow>
			{/each}
		</List>
	</App>
</Story>

<Story name="Wrapped Column" asChild>
	<App lang="en">
		<List class="bg-base-100 rounded-box shadow-md">
			{#each songs as s (s.name)}
				<ListRow>
					<div>
						<img
							class="rounded-box size-10"
							src="https://img.daisyui.com/images/profile/demo/{s.img}"
							alt=""
						/>
					</div>
					<div class="list-col-grow">
						<div>{s.name}</div>
						<div class="text-xs font-semibold uppercase opacity-60">{s.song}</div>
					</div>
					<p class="list-col-wrap text-xs">
						A song from the album with the same name, released this year.
					</p>
				</ListRow>
			{/each}
		</List>
	</App>
</Story>

<Story name="Ranked" asChild>
	<App lang="en">
		<List class="bg-base-100 rounded-box shadow-md">
			{#each songs as s, i (s.name)}
				<ListRow>
					<div class="text-4xl font-thin tabular-nums opacity-30">
						{String(i + 1).padStart(2, "0")}
					</div>
					<div class="list-col-grow">
						<div>{s.name}</div>
						<div class="text-xs font-semibold uppercase opacity-60">{s.song}</div>
					</div>
				</ListRow>
			{/each}
		</List>
	</App>
</Story>

<Story
	name="Interactive"
	parameters={{docs: {disable: true}, controls: {disable: false}}}
	args={{heading: "Most played songs this week"}}
>
	{#snippet template(args)}
		<App lang="en">
			<List class="bg-base-100 rounded-box shadow-md">
				<li class="p-4 pb-2 text-xs tracking-wide opacity-60">{args.heading}</li>
				<ListRow
					><div>Dio Lupa</div>
					<div class="opacity-60">Remaining Reason</div></ListRow
				>
				<ListRow
					><div>Ellie Beilish</div>
					<div class="opacity-60">Bears of a fever</div></ListRow
				>
			</List>
		</App>
	{/snippet}
</Story>
