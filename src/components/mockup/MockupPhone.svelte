<script lang="ts" module>
	import type {ClassValue, HTMLAttributes} from "svelte/elements";

	export interface Props extends HTMLAttributes<HTMLDivElement> {
		/** Classes for the display part. */
		displayClass?: ClassValue;
	}
</script>

<script lang="ts">
	const {displayClass, class: customClass, children, ...props}: Props = $props();
</script>

<div {...props} class={[customClass, "mockup-phone"]}>
	<div class="mockup-phone-camera"></div>
	<div class={["mockup-phone-display", displayClass]}>
		{@render children?.()}
	</div>
</div>
