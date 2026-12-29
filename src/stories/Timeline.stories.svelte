<script module>
	import CheckCircle from "@material-symbols/svg-400/rounded/check_circle.svg?icon";
	import {defineMeta} from "@storybook/addon-svelte-csf";
	import Timeline from "@juvofy/lib/components/display/Timeline.svelte";
	import TimelineItem from "@juvofy/lib/components/display/TimelineItem.svelte";
	import App from "../App.svelte";

	const events = [
		{year: "1984", text: "First Macintosh computer"},
		{year: "1998", text: "iMac"},
		{year: "2001", text: "iPod"},
		{year: "2007", text: "iPhone"},
	];

	const {Story} = defineMeta({
		title: "Display/Timeline",
		argTypes: {
			direction: {
				control: "radio",
				options: ["horizontal", "vertical"],
			},
			snap: {control: "boolean"},
			compact: {control: "boolean"},
		},
	});
</script>

<Story name="Horizontal" asChild>
	<App lang="en">
		<Timeline direction="horizontal">
			<TimelineItem>
				{#snippet start()}Planning{/snippet}
				{#snippet middle()}<CheckCircle class="size-5 fill-current" />{/snippet}
				{#snippet end()}Jan{/snippet}
			</TimelineItem>
			<TimelineItem>
				{#snippet start()}Development{/snippet}
				{#snippet middle()}<CheckCircle class="size-5 fill-current" />{/snippet}
				{#snippet end()}Mar{/snippet}
			</TimelineItem>
			<TimelineItem>
				{#snippet start()}Launch{/snippet}
				{#snippet middle()}<CheckCircle class="size-5 fill-current" />{/snippet}
				{#snippet end()}Jun{/snippet}
			</TimelineItem>
		</Timeline>
	</App>
</Story>

<Story name="Vertical" asChild>
	<App lang="en">
		<Timeline direction="vertical">
			<TimelineItem>
				{#snippet start()}Planning{/snippet}
				{#snippet middle()}<CheckCircle class="size-5 fill-current" />{/snippet}
				{#snippet end()}Jan{/snippet}
			</TimelineItem>
			<TimelineItem>
				{#snippet start()}Development{/snippet}
				{#snippet middle()}<CheckCircle class="size-5 fill-current" />{/snippet}
				{#snippet end()}Mar{/snippet}
			</TimelineItem>
			<TimelineItem>
				{#snippet start()}Launch{/snippet}
				{#snippet middle()}<CheckCircle class="size-5 fill-current" />{/snippet}
				{#snippet end()}Jun{/snippet}
			</TimelineItem>
		</Timeline>
	</App>
</Story>

<Story name="With Boxes" asChild>
	<App lang="en">
		<Timeline direction="vertical">
			{#each events as e (e.year)}
				<TimelineItem box="end">
					{#snippet start()}{e.year}{/snippet}
					{#snippet middle()}<CheckCircle class="size-5 fill-current" />{/snippet}
					{#snippet end()}{e.text}{/snippet}
				</TimelineItem>
			{/each}
		</Timeline>
	</App>
</Story>

<Story name="Compact" asChild>
	<App lang="en">
		<Timeline direction="vertical" compact>
			{#each events as e (e.year)}
				<TimelineItem box="end">
					{#snippet start()}{/snippet}
					{#snippet middle()}<CheckCircle class="size-5 fill-current" />{/snippet}
					{#snippet end()}<time class="font-mono italic">{e.year}</time> {e.text}{/snippet}
				</TimelineItem>
			{/each}
		</Timeline>
	</App>
</Story>

<Story name="Snap" asChild>
	<App lang="en">
		<Timeline direction="vertical" snap>
			{#each events as e (e.year)}
				<TimelineItem box="both">
					{#snippet start()}{e.year}{/snippet}
					{#snippet middle()}<CheckCircle class="size-5 fill-current" />{/snippet}
					{#snippet end()}{e.text}{/snippet}
				</TimelineItem>
			{/each}
		</Timeline>
	</App>
</Story>

<Story
	name="Interactive"
	parameters={{docs: {disable: true}, controls: {disable: false}}}
	args={{direction: "vertical", snap: false, compact: false}}
>
	{#snippet template(args)}
		<App lang="en">
			<Timeline direction={args.direction} snap={args.snap} compact={args.compact}>
				{#each events as e (e.year)}
					<TimelineItem box="end">
						{#snippet start()}{e.year}{/snippet}
						{#snippet middle()}<CheckCircle class="size-5 fill-current" />{/snippet}
						{#snippet end()}{e.text}{/snippet}
					</TimelineItem>
				{/each}
			</Timeline>
		</App>
	{/snippet}
</Story>
