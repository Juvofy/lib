<script module>
	import Favorite from "@material-symbols/svg-400/rounded/favorite.svg?icon";
	import TrendingUp from "@material-symbols/svg-400/rounded/trending_up.svg?icon";
	import {defineMeta} from "@storybook/addon-svelte-csf";
	import Button from "@juvofy/lib/components/actions/Button.svelte";
	import Stat from "@juvofy/lib/components/display/Stat.svelte";
	import Stats from "@juvofy/lib/components/display/Stats.svelte";
	import App from "../App.svelte";

	const {Story} = defineMeta({
		title: "Display/Stat",
		argTypes: {
			direction: {
				control: "radio",
				options: ["horizontal", "vertical"],
			},
			centered: {control: "boolean"},
			title: {control: "text"},
			value: {control: "text"},
			desc: {control: "text"},
		},
	});
</script>

<Story name="Basic" asChild>
	<App lang="en">
		<Stats class="shadow">
			<Stat title="Total Page Views" value="89,400" desc="21% more than last month" />
		</Stats>
	</App>
</Story>

<Story name="With figures" asChild>
	<App lang="en">
		<Stats class="shadow">
			<Stat title="Total Likes" value="25.6K" desc="21% more than last month">
				{#snippet figure()}
					<Favorite class="fill-primary size-8" />
				{/snippet}
			</Stat>
			<Stat title="Page Views" value="2.6M" desc="21% more than last month">
				{#snippet figure()}
					<TrendingUp class="fill-secondary size-8" />
				{/snippet}
			</Stat>
		</Stats>
	</App>
</Story>

<Story name="Centered" asChild>
	<App lang="en">
		<Stats class="shadow">
			<Stat centered title="Downloads" value="31K" desc="Jan 1st - Feb 1st" />
			<Stat centered title="New Users" value="4,200" desc="↗︎ 400 (22%)" />
			<Stat centered title="New Registers" value="1,200" desc="↘︎ 90 (14%)" />
		</Stats>
	</App>
</Story>

<Story name="Custom colors" asChild>
	<App lang="en">
		<Stats class="bg-primary text-primary-content">
			<Stat title="Account balance" value="$89,400">
				{#snippet actions()}
					<Button size="sm" variant="success">Add funds</Button>
				{/snippet}
			</Stat>
			<Stat title="Current balance" value="$89,400">
				{#snippet actions()}
					<Button size="sm">Withdrawal</Button>
					<Button size="sm">Deposit</Button>
				{/snippet}
			</Stat>
		</Stats>
	</App>
</Story>

<Story name="Vertical with actions" asChild>
	<App lang="en">
		<Stats direction="vertical" class="bg-base-100 border-base-300 border">
			<Stat title="Account balance" value="$89,400">
				{#snippet actions()}
					<Button size="xs" variant="success">Add funds</Button>
				{/snippet}
			</Stat>
			<Stat title="Current balance" value="$89,400" centered>
				{#snippet actions()}
					<Button size="xs">Withdrawal</Button>
					<Button size="xs">Deposit</Button>
				{/snippet}
			</Stat>
		</Stats>
	</App>
</Story>

<Story
	name="Interactive"
	parameters={{docs: {disable: true}, controls: {disable: false}}}
	args={{
		direction: "horizontal",
		centered: false,
		title: "Downloads",
		value: "31K",
		desc: "Jan 1st - Feb 1st",
	}}
>
	{#snippet template(args)}
		<App lang="en">
			<Stats direction={args.direction} class="shadow">
				<Stat title={args.title} value={args.value} desc={args.desc} centered={args.centered} />
				<Stat title="New Users" value="4,200" desc="↗︎ 400 (22%)" centered={args.centered} />
			</Stats>
		</App>
	{/snippet}
</Story>
