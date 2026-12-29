<script module>
	import {defineMeta} from "@storybook/addon-svelte-csf";
	import Time from "@juvofy/lib/components/html/Time.svelte";
	import App from "../App.svelte";

	const {Story} = defineMeta({
		title: "HTML/Time",
		args: {kind: "instant", lang: "en", value: "2026-01-05T08:05:00Z"},
		argTypes: {
			kind: {control: "select", options: ["instant", "plainDate", "plainTime"]},
			lang: {control: "select", options: ["en", "cs", "de"]},
			value: {
				control: "text",
				description: "ISO string matching the kind, e.g. 2026-01-05T08:05:00Z, 2026-01-05 or 08:30",
			},
		},
	});
</script>

<Story name="Formats" asChild>
	<App lang="en">
		<ul class="list-inside list-disc">
			<li>Instant: <Time instant={Temporal.Instant.from("2026-01-05T08:05:00Z")} /></li>
			<li>Plain date: <Time plainDate={Temporal.PlainDate.from("2026-01-05")} /></li>
			<li>Plain time: <Time plainTime={Temporal.PlainTime.from("08:30")} /></li>
		</ul>
	</App>
</Story>

<Story name="Czech locale" asChild>
	<App lang="cs">
		<ul class="list-inside list-disc">
			<li><Time instant={Temporal.Instant.from("2026-01-05T08:05:00Z")} /></li>
			<li><Time plainDate={Temporal.PlainDate.from("2026-01-05")} /></li>
			<li><Time plainTime={Temporal.PlainTime.from("08:30")} /></li>
		</ul>
	</App>
</Story>

<Story name="Interactive" parameters={{docs: {disable: true}, controls: {disable: false}}}>
	{#snippet template(args)}
		<App lang={args.lang}>
			{#if args.kind === "plainDate"}
				<Time plainDate={Temporal.PlainDate.from(args.value)} />
			{:else if args.kind === "plainTime"}
				<Time plainTime={Temporal.PlainTime.from(args.value)} />
			{:else}
				<Time instant={Temporal.Instant.from(args.value)} />
			{/if}
		</App>
	{/snippet}
</Story>
