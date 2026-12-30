<script lang="ts" module>
	import CloudUpload from "@material-symbols/svg-400/rounded/cloud_upload.svg?icon";
	import Delete from "@material-symbols/svg-400/rounded/delete.svg?icon";
	import type {HTMLAttributes} from "svelte/elements";
	import {getLocale} from "@juvofy/lib/App.svelte";
	import {getIconForFile} from "../display/FileTree.svelte";

	export interface Props extends HTMLAttributes<HTMLDivElement> {
		files?: File[];
		name?: string;
		accepts?: string[] | string;
	}

	// Static strings so Tailwind picks them up.
	const GRADIENTS = [
		"from-primary to-secondary text-primary-content",
		"from-secondary to-accent text-secondary-content",
		"from-accent to-primary text-accent-content",
		"from-info to-primary text-info-content",
		"from-success to-info text-success-content",
		"from-warning to-error text-warning-content",
		"from-error to-secondary text-error-content",
		"from-neutral to-primary text-neutral-content",
	];

	function getExtension(name: string) {
		const dot = name.lastIndexOf(".");
		return dot > 0 ? name.slice(dot + 1).toLowerCase() : "";
	}

	function getGradient(extension: string) {
		let hash = 0;
		for (const char of extension) {
			hash = (hash * 31 + char.charCodeAt(0)) >>> 0;
		}
		return GRADIENTS[hash % GRADIENTS.length];
	}

	/** Same rules as the `accept` attribute, which the browser does not apply to dropped files. */
	export function isAccepted(file: File, accepts?: string[] | string) {
		const rules = accepts
			?.toString()
			.split(",")
			.map(rule => rule.trim().toLowerCase())
			.filter(Boolean);

		return (
			!rules?.length ||
			rules.some(rule =>
				rule.startsWith(".")
					? file.name.toLowerCase().endsWith(rule)
					: rule.endsWith("/*")
						? file.type.startsWith(rule.slice(0, -1))
						: file.type === rule,
			)
		);
	}
</script>

<script lang="ts">
	const componentId = $props.id();
	let {
		files = $bindable([]),
		id = componentId,
		name,
		accepts,
		class: customClass,
		...rest
	}: Props = $props();

	const locale = $derived.by(getLocale());
	const units = ["byte", "kilobyte", "megabyte", "gigabyte"] as const;

	let input = $state<HTMLInputElement>();
	let dragging = $state(false);

	function formatSize(bytes: number) {
		const exponent = Math.min(Math.floor(Math.log(bytes || 1) / Math.log(1024)), units.length - 1);
		return new Intl.NumberFormat(locale, {
			style: "unit",
			unit: units[exponent],
			unitDisplay: "short",
			maximumFractionDigits: 1,
		}).format(bytes / 1024 ** exponent);
	}

	function add(list: FileList | null | undefined) {
		if (list?.length) {
			files = [...files, ...Array.from(list).filter(file => isAccepted(file, accepts))];
		}
	}

	// Keep the native input in sync so `name` submits every file (dropped ones included) with the form.
	$effect(() => {
		if (input) {
			const transfer = new DataTransfer();
			files.forEach(file => transfer.items.add(file));
			input.files = transfer.files;
		}
	});
</script>

<div class={["flex flex-col gap-2", customClass]} {...rest}>
	<label
		for={id}
		class={[
			"rounded-box flex cursor-pointer flex-col items-center gap-2 border-2 border-dashed p-6 text-center transition-colors",
			dragging
				? "border-primary bg-primary/5"
				: "border-base-300 bg-base-100 hover:border-primary/50",
		]}
		ondragenter={event => {
			event.preventDefault();
			dragging = true;
		}}
		ondragover={event => event.preventDefault()}
		ondragleave={event => {
			if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
				dragging = false;
			}
		}}
		ondrop={event => {
			event.preventDefault();
			dragging = false;
			add(event.dataTransfer?.files);
		}}
	>
		<span class="bg-primary/10 text-primary grid size-12 place-items-center rounded-full">
			<CloudUpload class="size-7 fill-current" />
		</span>
		<span>Drop files here or <span class="link link-primary font-medium">browse</span></span>
		{#if accepts?.length}
			<span class="text-base-content/60 text-xs">{accepts.toString().split(",").join(", ")}</span>
		{/if}
		<input
			bind:this={input}
			{id}
			{name}
			type="file"
			multiple
			class="sr-only"
			accept={accepts?.toString()}
			onchange={event => add(event.currentTarget.files)}
		/>
	</label>

	{#if files.length}
		<ul class="flex flex-col gap-2">
			{#each files as file (file)}
				{const extension = $derived(getExtension(file.name))}
				<li class="bg-base-200 rounded-box flex items-center gap-3 p-2 pr-3">
					{#if file.type.startsWith("image/")}
						<img
							alt=""
							class="rounded-field size-12 shrink-0 object-cover"
							{@attach img => {
								const url = URL.createObjectURL(file);
								img.src = url;
								return () => URL.revokeObjectURL(url);
							}}
						/>
					{:else}
						{const Icon = $derived(getIconForFile(file.name))}
						<span
							class={[
								"rounded-field flex size-12 shrink-0 flex-col items-center justify-center gap-0.5 bg-linear-to-br",
								getGradient(extension),
							]}
						>
							<Icon class="size-5 fill-current" />
							{#if extension}
								<span
									class="max-w-full truncate px-1 text-[0.5625rem] leading-none font-bold uppercase"
								>
									{extension}
								</span>
							{/if}
						</span>
					{/if}
					<span class="flex min-w-0 grow flex-col">
						<span class="truncate">{file.name}</span>
						<span class="text-base-content/60 text-xs">{formatSize(file.size)}</span>
					</span>
					<button
						type="button"
						class="btn btn-ghost btn-sm btn-square"
						aria-label="Remove {file.name}"
						onclick={() => (files = files.filter(f => f !== file))}
					>
						<Delete class="size-5 fill-current" />
					</button>
				</li>
			{/each}
		</ul>
		<div class="flex items-center justify-between">
			<span class="text-base-content/60 text-sm"
				>{files.length} {files.length === 1 ? "file" : "files"}</span
			>
			<button type="button" class="btn btn-ghost btn-sm" onclick={() => (files = [])}>Clear</button>
		</div>
	{/if}
</div>
