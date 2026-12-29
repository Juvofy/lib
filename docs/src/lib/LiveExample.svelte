<script lang="ts">
	import Alert from "@juvofy/lib/components/feedback/Alert.svelte";
	import Loading from "@juvofy/lib/components/feedback/Loading.svelte";
	import {loadExample} from "./data";

	/** Generated example module, e.g. "Badge/variants" (one per Storybook story). */
	const {module}: {module: string} = $props();
	const component = $derived(loadExample(module));
</script>

{#if component}
	{#await component}
		<Loading kind="dots" size="md" class="opacity-50" />
	{:then Example}
		<Example />
	{:catch error}
		<Alert variant="error" decoration="soft">Example failed to load: {error}</Alert>
	{/await}
{/if}
