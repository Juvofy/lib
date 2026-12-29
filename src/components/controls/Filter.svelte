<script lang="ts" module>
	import type {HTMLFormAttributes} from "svelte/elements";

	export interface FilterOption {
		value: string;
		label: string;
	}

	export interface Props extends HTMLFormAttributes {
		/** Choices rendered as radio buttons; plain strings are both value and label. */
		options: (string | FilterOption)[];
		/** Selected option value, `undefined` when nothing is selected. */
		value?: string;
		/** Radio group name, generated when omitted. */
		name?: string;
		/** Accessible label of the reset button. */
		resetLabel?: string;
	}
</script>

<script lang="ts">
	const componentId = $props.id();
	let {
		options,
		value = $bindable(),
		name = componentId,
		resetLabel = "Reset",
		class: customClass,
		onreset,
		...props
	}: Props = $props();

	const items = $derived(
		options.map(option => (typeof option === "string" ? {value: option, label: option} : option)),
	);
</script>

<form
	{...props}
	class={[customClass, "filter"]}
	onreset={event => {
		value = undefined;
		onreset?.(event);
	}}
>
	<input class="btn btn-square" type="reset" value="×" aria-label={resetLabel} />
	{#each items as item (item.value)}
		<input
			class="btn"
			type="radio"
			{name}
			value={item.value}
			aria-label={item.label}
			bind:group={value}
		/>
	{/each}
</form>
