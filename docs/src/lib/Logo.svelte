<script lang="ts">
	import Badge from "@juvofy/lib/components/display/Badge.svelte";
	import {siteData} from "./data";
</script>

<span class="flex items-center gap-2">
	<span
		class="bg-primary text-primary-content grid size-7 place-content-center rounded-lg text-sm font-black"
		>J</span
	>
	<span class="text-lg font-bold tracking-tight">Juvofy<span class="text-primary">Lib</span></span>
	<Badge decoration="ghost" size="xs" class="font-mono">{siteData.version}</Badge>
</span>
