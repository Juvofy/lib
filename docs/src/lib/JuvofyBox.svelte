<script lang="ts">
	import OpenInNew from "@material-symbols/svg-400/rounded/open_in_new.svg?icon";
	import Button from "@juvofy/lib/components/actions/Button.svelte";
	import Badge from "@juvofy/lib/components/display/Badge.svelte";
	import Collapse from "@juvofy/lib/components/display/Collapse.svelte";
	import Link from "@juvofy/lib/components/navigation/Link.svelte";
	import {tw} from "@juvofy/lib/utils/tw";
	import CopyButton from "./CopyButton.svelte";
	import type {ComponentPage} from "./data";
	import {href, storybook} from "./router.svelte";

	const {page}: {page: ComponentPage} = $props();
	const components = $derived(page.juvofy.components);
	const rootClass = $derived(page.classnames.find(c => c.type === "component")?.class ?? page.slug);
</script>

<section id="juvofy" class="not-prose my-8">
	<div class="mb-3 flex items-center gap-2">
		<span
			class="bg-primary text-primary-content grid size-6 place-content-center rounded text-xs font-black"
			>J</span
		>
		<h2 class="text-lg font-bold">Use with Juvofy Lib</h2>
	</div>

	{#if components.length}
		<p class="mb-4 text-sm opacity-80">
			{#if components.length === 1}
				Juvofy Lib wraps this daisyUI component in a typed Svelte 5 component.
			{:else}
				Juvofy Lib provides {components.length} Svelte components for this page.
			{/if}
			Color, size and style classes become props (see the <em>Juvofy Lib</em> column of the class
			table); any other attribute, including <code class="text-xs">class</code>, is passed to the root
			element.
		</p>
		<div class="grid grid-cols-1 gap-4">
			{#each components as component (component.name)}
				<div class="bg-base-100 rounded-box border-base-300 min-w-0 border">
					<div class="flex flex-wrap items-center gap-2 px-4 pt-3">
						<code class="text-base font-bold">&lt;{component.name}&gt;</code>
						<Badge size="sm" decoration="ghost">{component.category}</Badge>
						<span class="grow"></span>
						{#if component.storybookPath}
							<Button
								type="link"
								size="xs"
								decoration="ghost"
								href={storybook(component.storybookPath)}
								target="_blank"
								rel="noopener"
							>
								Storybook <OpenInNew class="size-3 fill-current" />
							</Button>
						{/if}
						<Button
							type="link"
							size="xs"
							decoration="ghost"
							href="https://github.com/Juvofy/lib/blob/trunk/{component.path}"
							target="_blank"
							rel="noopener"
						>
							Source <OpenInNew class="size-3 fill-current" />
						</Button>
					</div>
					<div class="code-box bg-neutral text-neutral-content rounded-box relative m-3">
						<CopyButton html={component.importHtml} />
						{@html component.importHtml}
					</div>
					{#if component.apiHtml}
						<Collapse
							icon="arrow"
							class="rounded-t-none"
							summary={{class: tw("min-h-0 py-2 text-sm font-semibold")}}
						>
							{#snippet title()}Props & API{/snippet}
							<div class="code-box bg-neutral text-neutral-content rounded-box relative">
								{@html component.apiHtml}
							</div>
						</Collapse>
					{/if}
				</div>
			{/each}
		</div>
	{:else}
		<p class="mb-3 text-sm opacity-80">
			There is no dedicated Svelte component for {page.title} yet, and you don't need one. daisyUI is bundled
			in <code class="text-xs">@juvofy/lib/app.tw.css</code>, so the classes below work directly in
			your markup:
		</p>
		<div class="code-box bg-neutral text-neutral-content rounded-box relative p-4 font-mono text-sm">
			&lt;div class="<span class="text-success">{rootClass}</span>"&gt;…&lt;/div&gt;
		</div>
		<p class="mt-3 text-sm opacity-80">
			Copy any of the <Link href="#html-examples">daisyUI examples</Link> below into a
			<code class="text-xs">.svelte</code> file. See
			<Link href={href("/docs/use/")}>Use with Juvofy</Link>.
		</p>
	{/if}
</section>
