<script lang="ts">
	import OpenInNew from "@material-symbols/svg-400/rounded/open_in_new.svg?icon";
	import Button from "@juvofy/lib/components/actions/Button.svelte";
	import ClassTable from "../lib/ClassTable.svelte";
	import type {ComponentPage, TocEntry} from "../lib/data";
	import ExampleBox from "../lib/ExampleBox.svelte";
	import JuvofyBox from "../lib/JuvofyBox.svelte";
	import LiveExample from "../lib/LiveExample.svelte";
	import {fixLinks, href, storybook} from "../lib/router.svelte";
	import Toc from "../lib/Toc.svelte";

	const {page}: {page: ComponentPage} = $props();

	const daisyExamples = $derived(page.sections.filter(s => s.kind === "example"));
	const toc = $derived<TocEntry[]>([
		{id: "juvofy", depth: 1, text: "Use with Juvofy Lib"},
		...(page.classnames.length ? [{id: "classes", depth: 1, text: "Class names"}] : []),
		...(page.juvofy.examples.length
			? [{id: "svelte-examples", depth: 1, text: "Svelte examples"}]
			: []),
		...page.juvofy.examples.map(e => ({id: e.id, depth: 3, text: `${e.group}: ${e.title}`})),
		...(daisyExamples.length ? [{id: "html-examples", depth: 1, text: "daisyUI examples"}] : []),
		...daisyExamples.map(e => ({id: e.id, depth: 3, text: e.title})),
	]);
</script>

<div class="flex justify-between gap-10">
	<div class="prose prose-sm md:prose-base w-full max-w-4xl min-w-0 grow pt-10">
		<div class="not-prose flex flex-wrap items-start gap-2">
			<h1 class="grow text-3xl font-extrabold md:text-4xl">{page.title}</h1>
			<div class="flex flex-wrap gap-1">
				{#if page.daisyUrl}
					<Button
						type="link"
						size="sm"
						decoration="ghost"
						href={page.daisyUrl}
						target="_blank"
						rel="noopener"
					>
						daisyUI docs <OpenInNew class="size-3.5 fill-current" />
					</Button>
				{/if}
				{#if page.source}
					<Button
						type="link"
						size="sm"
						decoration="ghost"
						href={page.source}
						target="_blank"
						rel="noopener"
					>
						CSS <OpenInNew class="size-3.5 fill-current" />
					</Button>
				{/if}
			</div>
		</div>
		{#if page.desc}
			<p {@attach fixLinks}>{@html page.desc}</p>
		{/if}

		<JuvofyBox {page} />

		{#if page.classnames.length}
			<h2 id="classes">Class names</h2>
			<p>
				All daisyUI classes of this component work in any Svelte markup. The <strong
					>Juvofy Lib</strong
				> column shows which prop of the Svelte component produces the class.
			</p>
			<ClassTable classnames={page.classnames} />
		{/if}

		{#if page.juvofy.examples.length}
			<h2 id="svelte-examples">Svelte examples</h2>
			<p>
				Live examples rendered by the Juvofy Lib components. They are generated from the
				<a href={storybook()} target="_blank" rel="noopener">Storybook</a> stories, so both always match.
			</p>
			{#each page.juvofy.examples as example (example.id)}
				<ExampleBox
					id={example.id}
					title="{example.group}: {example.title}"
					tabs={[{label: "Svelte", html: example.codeHtml}]}
				>
					{#snippet actions()}
						<Button
							type="link"
							size="xs"
							decoration="ghost"
							href={storybook(example.storybookPath)}
							target="_blank"
							rel="noopener"
						>
							Storybook <OpenInNew class="size-3 fill-current" />
						</Button>
					{/snippet}
					{#snippet preview()}
						<div class="flex w-full flex-wrap items-center justify-center gap-2">
							<LiveExample module={example.module} />
						</div>
					{/snippet}
				</ExampleBox>
			{/each}
		{/if}

		{#if page.sections.length}
			<h2 id="html-examples">daisyUI examples</h2>
			<p>
				The original daisyUI examples, imported from the
				<a href={page.daisyUrl} target="_blank" rel="noopener">daisyUI docs</a>. They are plain HTML
				classes, so you can paste them into any <code>.svelte</code> file of a Juvofy Lib project as
				they are (in Svelte, use <code>onclick={"{"}…{"}"}</code> instead of string event handlers).
				{#if page.juvofy.components.length}
					Prefer the <a href={href(`#juvofy`)}>Svelte component</a> where it covers your case.
				{/if}
			</p>
			{#each page.sections as section, index (index)}
				{#if section.kind === "prose"}
					<div {@attach fixLinks}>{@html section.html}</div>
				{:else}
					<ExampleBox
						id={section.id}
						title={section.title}
						desc={section.desc}
						tabs={[
							...(section.htmlCode ? [{label: "HTML", html: section.htmlCode}] : []),
							...(section.jsxCode ? [{label: "JSX", html: section.jsxCode}] : []),
						]}
					>
						{#snippet preview()}
							{#if section.html}
								{@html section.html}
							{:else}
								<span class="text-sm opacity-60"
									>This example needs a framework, see the code tab.</span
								>
							{/if}
						{/snippet}
					</ExampleBox>
				{/if}
			{/each}
		{/if}
	</div>
	<Toc entries={toc} />
</div>
