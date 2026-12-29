<script lang="ts">
	import Check from "@material-symbols/svg-400/rounded/check.svg?icon";
	import Copy from "@material-symbols/svg-400/rounded/content_copy.svg?icon";
	import Button from "@juvofy/lib/components/actions/Button.svelte";
	import Tooltip from "@juvofy/lib/components/feedback/Tooltip.svelte";

	/** Highlighted HTML (its text content is copied) or plain `text`. */
	const {html, text}: {html?: string; text?: string} = $props();
	let copied = $state(false);

	async function copy() {
		let value = text;
		if (value === undefined) {
			const element = document.createElement("div");
			element.innerHTML = html ?? "";
			value = element.textContent ?? "";
		}
		await navigator.clipboard.writeText(value);
		copied = true;
		setTimeout(() => (copied = false), 2000);
	}
</script>

<Tooltip placement="left" content={copied ? "copied" : "copy"} class="absolute top-2 right-2 z-10">
	<Button
		shape="square"
		size="sm"
		decoration="ghost"
		class="text-neutral-content"
		onclick={copy}
		aria-label="Copy code"
	>
		{#if copied}
			<Check class="size-4 fill-current" />
		{:else}
			<Copy class="size-4 fill-current" />
		{/if}
	</Button>
</Tooltip>
