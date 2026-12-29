<script lang="ts" module>
	const themes = [
		"light",
		"dark",
		"cupcake",
		"bumblebee",
		"emerald",
		"corporate",
		"synthwave",
		"retro",
		"cyberpunk",
		"valentine",
		"halloween",
		"garden",
		"forest",
		"aqua",
		"lofi",
		"pastel",
		"fantasy",
		"wireframe",
		"black",
		"luxury",
		"dracula",
		"cmyk",
		"autumn",
		"business",
		"acid",
		"lemonade",
		"night",
		"coffee",
		"winter",
		"dim",
		"nord",
		"sunset",
		"caramellatte",
		"abyss",
		"silk",
	];

	const STORAGE_KEY = "juvofy-docs-theme";

	function readTheme() {
		try {
			return localStorage.getItem(STORAGE_KEY) ?? "";
		} catch {
			return "";
		}
	}
</script>

<script lang="ts">
	import Palette from "@material-symbols/svg-400/rounded/palette.svg?icon";
	import Button from "@juvofy/lib/components/actions/Button.svelte";
	import Dropdown from "@juvofy/lib/components/actions/Dropdown.svelte";
	import MenuItem from "@juvofy/lib/components/navigation/MenuItem.svelte";
	import {tw} from "@juvofy/lib/utils/tw";

	let theme = $state(readTheme());
	let menu = $state<HTMLUListElement>();
	function pick(name: string) {
		theme = name;
		menu?.hidePopover();
	}

	$effect(() => {
		// On <body> (not <html>): the library's own app.tw.css sets light colors on :root.
		if (theme) {
			document.body.dataset.theme = theme;
		} else {
			delete document.body.dataset.theme;
		}
		try {
			localStorage.setItem(STORAGE_KEY, theme);
		} catch {
			// private mode - the choice just isn't remembered
		}
	});
</script>

<Dropdown bind:root={menu} align="end" class="mt-2 max-h-[70vh] flex-nowrap overflow-y-auto">
	{#snippet button({popover})}
		<Button decoration="ghost" size="sm" class="gap-1" aria-label="Change theme" {@attach popover}>
			<Palette class="size-5 fill-current" />
			<span class="hidden capitalize sm:inline">{theme || "Theme"}</span>
		</Button>
	{/snippet}
	{#snippet content()}
		<MenuItem active={!theme} inner={{onclick: () => pick("")}}>Default</MenuItem>
		{#each themes as name (name)}
			<MenuItem
				inner={{
					"data-theme": name,
					"class": tw(
						"bg-base-100 text-base-content my-1 flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm",
						{"outline-2": theme === name},
					),
					"onclick": () => pick(name),
				}}
			>
				<span class="grow text-left capitalize">{name}</span>
				<span class="flex gap-0.5">
					<span class="bg-primary size-2 rounded-full"></span>
					<span class="bg-secondary size-2 rounded-full"></span>
					<span class="bg-accent size-2 rounded-full"></span>
					<span class="bg-neutral size-2 rounded-full"></span>
				</span>
			</MenuItem>
		{/each}
	{/snippet}
</Dropdown>
