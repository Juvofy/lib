<script lang="ts" module>
	import ChevronLeft from "@material-symbols/svg-400/rounded/chevron_left.svg?icon";
	import ChevronRight from "@material-symbols/svg-400/rounded/chevron_right.svg?icon";
	import type {HTMLAttributes} from "svelte/elements";
	import {tw} from "@juvofy/lib/utils/tw";

	const sizes = tw.prefixed("btn-xs", "btn-sm", "btn-md", "btn-lg", "btn-xl");

	let previousLabel = $state("Previous page");
	let nextLabel = $state("Next page");

	/** Default labels used when the corresponding props are not passed. */
	export const settings = {
		get previousLabel() {
			return previousLabel;
		},
		set previousLabel(value: string) {
			previousLabel = value;
		},
		get nextLabel() {
			return nextLabel;
		},
		set nextLabel(value: string) {
			nextLabel = value;
		},
	};

	export interface Props extends Omit<HTMLAttributes<HTMLElement>, "children"> {
		/** Current page, 1-based. */
		page?: number;
		/** Total number of pages. */
		pages: number;
		size?: tw.InferPrefixed<typeof sizes>;
		previousLabel?: string;
		nextLabel?: string;
	}
</script>

<script lang="ts">
	let {
		page = $bindable(1),
		pages,
		size,
		previousLabel = settings.previousLabel,
		nextLabel = settings.nextLabel,
		class: customClass,
		...props
	}: Props = $props();
</script>

<nav {...props} class={[customClass, "join"]}>
	<button
		type="button"
		class={["join-item btn", sizes(size)]}
		aria-label={previousLabel}
		title={previousLabel}
		disabled={page <= 1}
		onclick={() => page--}
	>
		<ChevronLeft class="size-4 fill-current" />
	</button>
	{#each {length: pages}, index (index)}
		<button
			type="button"
			class={["join-item btn", sizes(size), index + 1 === page && "btn-active"]}
			aria-current={index + 1 === page ? "page" : undefined}
			onclick={() => (page = index + 1)}
		>
			{index + 1}
		</button>
	{/each}
	<button
		type="button"
		class={["join-item btn", sizes(size)]}
		aria-label={nextLabel}
		title={nextLabel}
		disabled={page >= pages}
		onclick={() => page++}
	>
		<ChevronRight class="size-4 fill-current" />
	</button>
</nav>
