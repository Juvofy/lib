<script lang="ts" module>
	import Add from "@material-symbols/svg-400/rounded/add.svg?icon";
	import Close from "@material-symbols/svg-400/rounded/close.svg?icon";
	import type {HTMLAttributes} from "svelte/elements";

	let label = $state("Add");

	/** Default labels used when the corresponding props are not passed. */
	export const settings = {
		get label() {
			return label;
		},
		set label(value: string) {
			label = value;
		},
	};

	export interface Props extends HTMLAttributes<HTMLDivElement> {
		label?: string;
	}
</script>

<script lang="ts">
	const {children, label = settings.label, ...props}: Props = $props();
</script>

<div {...props} class={["fab items-start", props.class]}>
	<!-- a focusable div with tabindex is necessary to work on all browsers. role="button" is necessary for accessibility -->
	<div tabindex="0" role="button" class="btn btn-lg btn-circle btn-primary" title={label}>
		<Add class="w-6 fill-current" />
	</div>

	<div class="fab-close">
		<span class="btn btn-lg btn-error btn-circle">
			<Close class="w-6 fill-current" />
		</span>
	</div>

	{@render children?.()}
</div>
