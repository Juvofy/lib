<script lang="ts" module>
	import type {Snippet} from "svelte";

	export interface CodeTab {
		label: string;
		html: string;
	}
</script>

<script lang="ts">
	import Tag from "@material-symbols/svg-400/rounded/tag.svg?icon";
	import Tab from "@juvofy/lib/components/navigation/Tab.svelte";
	import Tabs from "@juvofy/lib/components/navigation/Tabs.svelte";
	import CopyButton from "./CopyButton.svelte";
	import {fixLinks} from "./router.svelte";

	interface Props {
		id: string;
		title: string;
		desc?: string;
		tabs: CodeTab[];
		preview: Snippet;
		actions?: Snippet;
	}

	const {id, title, desc, tabs, preview, actions}: Props = $props();
</script>

<section class="not-prose my-10" {id}>
	<div class="flex items-center gap-2 pb-3">
		<a
			href="#{id}"
			class="bg-base-100 hover:bg-primary/10 border-base-content/10 text-base-content/50 grid size-6 place-content-center rounded border"
			aria-label="Link to {title}"
		>
			<Tag class="size-3.5 fill-current" />
		</a>
		<h3 class="grow text-lg font-semibold">{title}</h3>
		{@render actions?.()}
	</div>
	{#if desc}
		<div class="pb-4 text-xs opacity-70" {@attach fixLinks}>{@html desc}</div>
	{/if}
	<Tabs variant="lift">
		<Tab id="preview" label="Preview" tabBg="var(--color-base-100)">
			<div class="border-base-300 rounded-box rounded-ss-none border">
				<div
					class="preview bg-base-100 rounded-box flex min-h-24 flex-wrap items-center justify-center gap-2 overflow-x-auto p-4 xl:py-10"
				>
					{@render preview()}
				</div>
			</div>
		</Tab>
		{#each tabs as tab, index (tab.label)}
			<Tab
				id="code-{index}"
				label={tab.label}
				tabBg="var(--color-neutral)"
				class="aria-selected:text-neutral-content!"
			>
				<div class="border-base-300 rounded-box rounded-ss-none border">
					<div
						class="code-box bg-neutral text-neutral-content rounded-box relative rounded-ss-none"
					>
						<CopyButton html={tab.html} />
						{@html tab.html}
					</div>
				</div>
			</Tab>
		{/each}
	</Tabs>
</section>
