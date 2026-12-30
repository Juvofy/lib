<script lang="ts">
	import Button from "@juvofy/lib/components/actions/Button.svelte";
	import Checkbox from "@juvofy/lib/components/controls/Checkbox.svelte";
	import Slider from "@juvofy/lib/components/controls/Slider.svelte";
	import Toggle from "@juvofy/lib/components/controls/Toggle.svelte";
	import Badge from "@juvofy/lib/components/display/Badge.svelte";
	import Card from "@juvofy/lib/components/display/Card.svelte";
	import Alert from "@juvofy/lib/components/feedback/Alert.svelte";
	import RadialProgress from "@juvofy/lib/components/feedback/RadialProgress.svelte";
	import Footer from "@juvofy/lib/components/layout/Footer.svelte";
	import Hero from "@juvofy/lib/components/layout/Hero.svelte";
	import Link from "@juvofy/lib/components/navigation/Link.svelte";
	import {tw} from "@juvofy/lib/utils/tw";
	import CopyButton from "../lib/CopyButton.svelte";
	import {juvofyComponentCount, siteData} from "../lib/data";
	import {href} from "../lib/router.svelte";

	const daisyCount = siteData.nav
		.flatMap(g => g.items)
		.filter(i => i.href.startsWith("/components/")).length;
	let progress = $state(70);
	const install = "pnpm add @juvofy/lib daisyui tailwindcss";

	const features = [
		{
			title: "Typed Svelte 5 components",
			text: "Runes, snippets and bindable props. Color, size and style classes become autocompleted props.",
		},
		{
			title: "100% daisyUI",
			text: "Every daisyUI class and theme works. Use a component when it helps, plain classes when it doesn't.",
		},
		{
			title: "Vite plugins",
			text: "Inline, de-duplicated SVG icons (?icon) and build-time Shiki highlighting (?shiki).",
		},
		{
			title: "Utilities",
			text: "Reactive breakpoints, storage state, typed class maps (tw), ranges, events and more.",
		},
	];
</script>

<svelte:head><title>Juvofy Lib – daisyUI components for Svelte 5</title></svelte:head>

<Hero
	class="bg-base-200 min-h-[calc(100vh-4rem)]"
	content={{class: tw("max-w-6xl flex-col gap-12 px-4 py-16 lg:flex-row")}}
>
	<div class="flex-1">
		<p class="mb-4 font-mono text-sm opacity-70">
			daisyUI {siteData.daisyVersion}, Svelte 5, Tailwind 4
		</p>
		<h1 class="text-5xl leading-tight font-black md:text-6xl">
			daisyUI,<br /><span class="text-primary">as Svelte components.</span>
		</h1>
		<p class="mt-6 max-w-xl text-lg opacity-80">
			Juvofy Lib is a typed Svelte 5 implementation of daisyUI with Vite plugins and TypeScript
			utilities.
			{juvofyComponentCount} components cover {daisyCount} daisyUI component pages.
		</p>
		<div class="mt-8 flex flex-wrap gap-3">
			<Button type="link" variant="primary" size="lg" href={href("/docs/intro/")}>Get started</Button>
			<Button type="link" size="lg" href={href("/components/")}>Components</Button>
		</div>
		<div
			class="bg-neutral text-neutral-content rounded-box relative mt-8 max-w-md p-4 pr-14 font-mono text-sm"
		>
			<span class="opacity-50">$</span>
			{install}
			<CopyButton text={install} />
		</div>
	</div>
	<div class="grid flex-1 gap-4 sm:grid-cols-2">
		<Card class="bg-base-100 shadow-sm" size="sm">
			{#snippet title()}Buttons{/snippet}
			<div class="flex flex-wrap gap-2">
				<Button variant="primary" size="sm">Primary</Button>
				<Button variant="secondary" size="sm" decoration="soft">Soft</Button>
				<Button size="sm" decoration="outline">Outline</Button>
			</div>
		</Card>
		<Card class="bg-base-100 shadow-sm" size="sm">
			{#snippet title()}Badges{/snippet}
			<div class="flex flex-wrap gap-2">
				<Badge variant="info">info</Badge>
				<Badge variant="success" decoration="soft">success</Badge>
				<Badge variant="error" decoration="outline">error</Badge>
			</div>
		</Card>
		<Card class="bg-base-100 shadow-sm" size="sm">
			{#snippet title()}Controls{/snippet}
			<Slider bind:value={progress} variant="primary" size="sm" />
			<div class="flex gap-4">
				<Toggle variant="success" checked />
				<Checkbox variant="primary" checked />
			</div>
		</Card>
		<Card class="bg-base-100 shadow-sm" size="sm">
			{#snippet title()}Feedback{/snippet}
			<div class="flex items-center gap-4">
				<RadialProgress value={progress} variant="primary" />
				<span class="text-sm opacity-70">Bound to the slider</span>
			</div>
		</Card>
		<Alert variant="success" decoration="soft" class="sm:col-span-2">
			<span>These components are live. Drag the slider.</span>
		</Alert>
	</div>
</Hero>

<div class="mx-auto grid max-w-6xl gap-6 px-4 py-20 sm:grid-cols-2 lg:grid-cols-4">
	{#each features as feature (feature.title)}
		<div>
			<h2 class="mb-2 text-lg font-bold">{feature.title}</h2>
			<p class="text-sm opacity-70">{feature.text}</p>
		</div>
	{/each}
</div>

<Footer centered class="bg-base-200 p-10 text-sm">
	<p>
		Juvofy Lib <Link href={href("/docs/changelog/")}>{siteData.version}</Link>, MIT licensed. Built on
		<Link href="https://daisyui.com">daisyUI</Link>; the component pages are generated from the daisyUI
		docs.
	</p>
</Footer>
