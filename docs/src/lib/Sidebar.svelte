<script lang="ts">
	import OpenInNew from "@material-symbols/svg-400/rounded/open_in_new.svg?icon";
	import Button from "@juvofy/lib/components/actions/Button.svelte";
	import Field from "@juvofy/lib/components/controls/Field.svelte";
	import Badge from "@juvofy/lib/components/display/Badge.svelte";
	import Menu from "@juvofy/lib/components/navigation/Menu.svelte";
	import MenuItem from "@juvofy/lib/components/navigation/MenuItem.svelte";
	import {siteData} from "./data";
	import Logo from "./Logo.svelte";
	import {href, router, storybook} from "./router.svelte";

	let filter = $state("");

	const groups = $derived(
		siteData.nav
			.map(group => ({
				...group,
				items: group.items.filter(item =>
					`${item.name} ${item.juvofy?.join(" ") ?? ""}`
						.toLowerCase()
						.includes(filter.toLowerCase()),
				),
			}))
			.filter(group => group.items.length > 0),
	);
</script>

<aside class="bg-base-100 border-base-content/5 flex min-h-screen w-72 flex-col border-r">
	<div class="bg-base-100/90 sticky top-0 z-20 flex h-16 items-center gap-2 px-4 backdrop-blur">
		<Button type="link" href={href("/")} decoration="ghost" class="gap-1 px-2" aria-label="Home">
			<Logo />
		</Button>
	</div>
	<div class="px-4">
		<Field
			type="search"
			size="sm"
			class="w-full"
			placeholder="Filter components…"
			aria-label="Filter menu"
			bind:value={filter}
		/>
	</div>
	<Menu class="w-full px-3 pb-24">
		{#each groups as group (group.name)}
			<li>
				<h2 class="menu-title flex items-center gap-2">
					{group.name}
				</h2>
				<ul>
					{#each group.items as item (item.href)}
						<MenuItem href={href(item.href)} active={router.path === item.href}>
							<span class="grow">{item.name}</span>
							{#if item.badge}
								<Badge variant="primary" size="xs" decoration="soft">{item.badge}</Badge>
							{/if}
							{#if item.href.startsWith("/components/") && !item.juvofy?.length}
								<span
									class="text-xs opacity-50"
									title="No Svelte component, daisyUI classes only">css</span
								>
							{/if}
						</MenuItem>
					{/each}
				</ul>
			</li>
		{/each}
		<li>
			<h2 class="menu-title">Tools</h2>
			<ul>
				<MenuItem href={storybook()} inner={{target: "_blank", rel: "noopener"}}>
					<span class="grow">Storybook</span>
					<OpenInNew class="size-3.5 fill-current opacity-60" />
				</MenuItem>
				<MenuItem href="https://daisyui.com/" inner={{target: "_blank", rel: "noopener"}}>
					<span class="grow">daisyUI {siteData.daisyVersion}</span>
					<OpenInNew class="size-3.5 fill-current opacity-60" />
				</MenuItem>
			</ul>
		</li>
	</Menu>
</aside>
