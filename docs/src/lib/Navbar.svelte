<script lang="ts">
	import Menu from "@material-symbols/svg-400/rounded/menu.svg?icon";
	import OpenInNew from "@material-symbols/svg-400/rounded/open_in_new.svg?icon";
	import Button from "@juvofy/lib/components/actions/Button.svelte";
	import Navbar from "@juvofy/lib/components/navigation/Navbar.svelte";
	import Logo from "./Logo.svelte";
	import {href, storybook} from "./router.svelte";
	import Search from "./Search.svelte";
	import ThemeSwitch from "./ThemeSwitch.svelte";

	const {home = false}: {home?: boolean} = $props();
</script>

<div
	class="bg-base-100/90 border-base-content/5 sticky top-0 z-30 flex h-16 w-full justify-center border-b backdrop-blur"
>
	<Navbar role="navigation" class="w-full gap-2 px-2 md:px-6">
		<div class="flex flex-1 items-center gap-2">
			{#if !home}
				<Button
					tag="label"
					for="docs-drawer"
					decoration="ghost"
					shape="square"
					class="drawer-button lg:hidden"
					aria-label="Open menu"
				>
					<Menu class="size-6 fill-current" />
				</Button>
			{/if}
			<Button
				type="link"
				href={href("/")}
				decoration="ghost"
				class={["gap-1 px-2", !home && "lg:hidden"]}
				aria-label="Home"
			>
				<Logo />
			</Button>
			<Search />
		</div>
		<div class="flex items-center gap-1">
			<Button
				type="link"
				href={href("/docs/intro/")}
				decoration="ghost"
				size="sm"
				class="hidden md:inline-flex">Docs</Button
			>
			<Button
				type="link"
				href={href("/components/")}
				decoration="ghost"
				size="sm"
				class="hidden md:inline-flex">Components</Button
			>
			<Button
				type="link"
				href={storybook()}
				target="_blank"
				rel="noopener"
				decoration="ghost"
				size="sm"
			>
				Storybook
				<OpenInNew class="size-3.5 fill-current opacity-60" />
			</Button>
			<Button
				type="link"
				href="https://github.com/Juvofy/lib"
				target="_blank"
				rel="noopener"
				decoration="ghost"
				size="sm"
				shape="square"
				aria-label="GitHub"
			>
				<svg viewBox="0 0 24 24" class="size-5 fill-current" aria-hidden="true">
					<path
						d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2.2c-3.3.7-4-1.4-4-1.4-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.2.5-2.3 1.3-3.1-.2-.4-.6-1.6 0-3.2 0 0 1-.3 3.4 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.6.2 2.8.1 3.2.8.8 1.3 1.9 1.3 3.2 0 4.6-2.8 5.6-5.5 5.9.5.4.9 1.1.9 2.2v3.3c0 .3.1.7.8.6A12 12 0 0 0 12 .3"
					/>
				</svg>
			</Button>
			<ThemeSwitch />
		</div>
	</Navbar>
</div>
