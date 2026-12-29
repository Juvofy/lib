<script lang="ts" module>
	import type {ElementProps} from "@juvofy/lib/utils/ElementProps";

	export type HeadingLevel = 1 | 2 | 3 | 4 | 5 | 6;

	export type Props<Level extends HeadingLevel = HeadingLevel> = ElementProps<`h${HeadingLevel}`> & {
		level: Level;
	};
</script>

<script lang="ts" generics="Level extends HeadingLevel">
	import GenericElement from "./GenericElement.svelte";

	let {level, element = $bindable(), ...props}: Props<Level> = $props();
</script>

<GenericElement tag={`h${level}`} bind:element {...props} />
