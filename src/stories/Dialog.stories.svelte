<script module>
	import {defineMeta} from "@storybook/addon-svelte-csf";
	import Button from "@juvofy/lib/components/actions/Button.svelte";
	import Dialog from "@juvofy/lib/components/actions/Dialog.svelte";
	import App from "../App.svelte";

	const {Story} = defineMeta({
		title: "Actions/Dialog",
		argTypes: {
			type: {
				control: "select",
				options: ["none", "text", "email", "password", "number", "textarea"],
			},
			title: {control: "text"},
			body: {control: "text"},
			confirmButton: {control: "text"},
			cancelButton: {control: "text"},
			closeWhenBackdropClicked: {control: "boolean"},
		},
	});
</script>

<script lang="ts">
	// Placeholder until bind:this assigns the real instance.
	const stub = (): Dialog => ({
		cancel() {},
		close() {},
		fire: () => Promise.resolve(false),
		isOpen: () => false,
	});

	let alertDialog = $state<Dialog>(stub());
	let confirmDialog = $state<Dialog>(stub());
	let promptDialog = $state<Dialog>(stub());
	let passwordDialog = $state<Dialog>(stub());
	let numberDialog = $state<Dialog>(stub());
	let textareaDialog = $state<Dialog>(stub());
	let selectDialog = $state<Dialog>(stub());
	let radioDialog = $state<Dialog>(stub());
	let checkboxDialog = $state<Dialog>(stub());
	let interactiveDialog = $state<Dialog>(stub());

	let confirmResult = $state<unknown>("not answered");
	let promptResult = $state<unknown>("not answered");
	let selectResult = $state<unknown>("not answered");
	let radioResult = $state<unknown>("not answered");
	let checkboxResult = $state<unknown>("not answered");
	let interactiveResult = $state<unknown>("not answered");
</script>

<Story name="Alert" asChild>
	<App lang="en">
		<Button
			onclick={() =>
				alertDialog.fire({
					type: "none",
					title: "Saved",
					body: "Your changes have been saved.",
					cancelButton: false,
				})}
			class="w-fit"
			variant="primary"
		>
			Open dialog
		</Button>
		<Dialog bind:this={alertDialog} />
	</App>
</Story>

<Story name="Confirm" asChild>
	<App lang="en">
		<div class="flex items-center gap-4">
			<Button
				onclick={async () =>
					(confirmResult = await confirmDialog.fire({
						type: "none",
						title: "Delete file?",
						body: "This action cannot be undone.",
						confirmButton: "Delete",
						cancelButton: "Keep",
						closeWhenBackdropClicked: false,
					}))}
				class="w-fit"
				variant="error"
			>
				Delete file
			</Button>
			<span>Result: {String(confirmResult)}</span>
		</div>
		<Dialog bind:this={confirmDialog} />
	</App>
</Story>

<Story name="Prompt" asChild>
	<App lang="en">
		<div class="flex items-center gap-4">
			<Button
				onclick={async () =>
					(promptResult = await promptDialog.fire({
						type: "text",
						title: "Rename",
						body: "Enter a new name.",
						inputOptions: {placeholder: "Name"},
					}))}
				class="w-fit"
				variant="primary"
			>
				Open dialog
			</Button>
			<span>Result: {String(promptResult)}</span>
		</div>
		<Dialog bind:this={promptDialog} />
	</App>
</Story>

<Story name="Input types" asChild>
	<App lang="en">
		<div class="flex flex-wrap gap-2">
			<Button
				onclick={() =>
					passwordDialog.fire({
						type: "password",
						title: "Password",
						body: "Enter your password.",
					})}
				class="w-fit"
			>
				Password
			</Button>
			<Button
				onclick={() =>
					numberDialog.fire({
						type: "number",
						title: "Quantity",
						inputOptions: {min: 1, max: 10, step: 1},
					})}
				class="w-fit"
			>
				Number
			</Button>
			<Button
				onclick={() =>
					textareaDialog.fire({
						type: "textarea",
						title: "Feedback",
						inputOptions: {rows: 4, placeholder: "Tell us more"},
					})}
				class="w-fit"
			>
				Textarea
			</Button>
		</div>
		<Dialog bind:this={passwordDialog} />
		<Dialog bind:this={numberDialog} />
		<Dialog bind:this={textareaDialog} />
	</App>
</Story>

<Story name="Choices" asChild>
	<App lang="en">
		<div class="flex flex-wrap items-center gap-2">
			<Button
				onclick={async () =>
					(selectResult = await selectDialog.fire({
						type: "select",
						title: "Language",
						value: "en",
						inputOptions: {en: "English", cs: "Czech", de: "German"},
					}))}
				class="w-fit"
			>
				Select
			</Button>
			<span>{String(selectResult)}</span>
			<Button
				onclick={async () =>
					(radioResult = await radioDialog.fire({
						type: "radio",
						title: "Plan",
						value: "free",
						inputOptions: {free: "Free", pro: "Pro"},
					}))}
				class="w-fit"
			>
				Radio
			</Button>
			<span>{String(radioResult)}</span>
			<Button
				onclick={async () =>
					(checkboxResult = await checkboxDialog.fire({
						type: "checkbox",
						title: "Notifications",
						value: ["email"],
						inputOptions: {email: "E-mail", sms: "SMS"},
					}))}
				class="w-fit"
			>
				Checkbox
			</Button>
			<span>{String(checkboxResult)}</span>
		</div>
		<Dialog bind:this={selectDialog} />
		<Dialog bind:this={radioDialog} />
		<Dialog bind:this={checkboxDialog} />
	</App>
</Story>

<Story
	name="Interactive"
	parameters={{docs: {disable: true}, controls: {disable: false}}}
	args={{
		type: "text",
		title: "Title",
		body: "Body text",
		confirmButton: "OK",
		cancelButton: "Cancel",
		closeWhenBackdropClicked: true,
	}}
>
	{#snippet template(args)}
		<App lang="en">
			<div class="flex items-center gap-4">
				<Button
					onclick={async () =>
						(interactiveResult = await interactiveDialog.fire({
							type: args.type,
							title: args.title,
							body: args.body,
							confirmButton: args.confirmButton,
							cancelButton: args.cancelButton,
							closeWhenBackdropClicked: args.closeWhenBackdropClicked,
						}))}
					class="w-fit"
					variant="primary"
				>
					Open dialog
				</Button>
				<span>Result: {String(interactiveResult)}</span>
			</div>
			<Dialog bind:this={interactiveDialog} />
		</App>
	{/snippet}
</Story>
