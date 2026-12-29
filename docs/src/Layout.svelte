<script lang="ts">
	import App from "@juvofy/lib/App.svelte";
	import Navbar from "./lib/Navbar.svelte";
	import {router} from "./lib/router.svelte";
	import Sidebar from "./lib/Sidebar.svelte";
	import ComponentsIndex from "./pages/ComponentsIndex.svelte";
	import Home from "./pages/Home.svelte";
	import PageView from "./pages/PageView.svelte";

	let drawerOpen = $state(false);

	$effect(() => {
		void router.path;
		drawerOpen = false;
	});
</script>

<App lang="en">
	{#if router.path === "/"}
		<Navbar home />
		<Home />
	{:else}
		<div class="drawer lg:drawer-open">
			<input id="docs-drawer" type="checkbox" class="drawer-toggle" bind:checked={drawerOpen} />
			<div class="drawer-content min-w-0">
				<Navbar />
				<main class="px-4 pb-24 md:px-8 xl:px-12">
					{#key router.path}
						{#if router.path === "/components/"}
							<ComponentsIndex />
						{:else}
							<PageView path={router.path} />
						{/if}
					{/key}
				</main>
			</div>
			<div class="drawer-side z-40" style="scroll-behavior: smooth; scroll-padding-top: 5rem">
				<label for="docs-drawer" class="drawer-overlay" aria-label="Close menu"></label>
				<Sidebar />
			</div>
		</div>
	{/if}
</App>
