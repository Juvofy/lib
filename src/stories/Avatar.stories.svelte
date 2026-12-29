<script module>
	import {defineMeta} from "@storybook/addon-svelte-csf";
	import Avatar from "@juvofy/lib/components/display/Avatar.svelte";
	import AvatarGroup from "@juvofy/lib/components/display/AvatarGroup.svelte";
	import {tw} from "@juvofy/lib/utils/tw";
	import App from "../App.svelte";

	const {Story} = defineMeta({
		title: "Display/Avatar",
		argTypes: {
			presence: {
				control: "select",
				options: [undefined, "online", "offline"],
			},
			innerClass: {control: "text"},
			mask: {
				control: "select",
				options: [undefined, "squircle", "heart", "hexagon-2", "triangle"],
			},
		},
	});
</script>

<Story name="Sizes and Shapes" asChild>
	<App lang="en">
		<div class="flex items-center gap-4">
			<Avatar
				src="https://img.daisyui.com/images/profile/demo/superperson@192.webp"
				alt="Avatar"
				innerClass={tw("w-32 rounded")}
			/>
			<Avatar
				src="https://img.daisyui.com/images/profile/demo/superperson@192.webp"
				alt="Avatar"
				innerClass={tw("w-20 rounded-xl")}
			/>
			<Avatar
				src="https://img.daisyui.com/images/profile/demo/superperson@192.webp"
				alt="Avatar"
				innerClass={tw("w-16 rounded-full")}
			/>
			<Avatar
				src="https://img.daisyui.com/images/profile/demo/superperson@192.webp"
				alt="Avatar"
				innerClass={tw("w-16")}
				mask="squircle"
			/>
		</div>
	</App>
</Story>

<Story name="Group" asChild>
	<App lang="en">
		<AvatarGroup>
			<Avatar
				src="https://img.daisyui.com/images/profile/demo/batperson@192.webp"
				alt="Avatar"
				innerClass={tw("w-12")}
			/>
			<Avatar
				src="https://img.daisyui.com/images/profile/demo/spiderperson@192.webp"
				alt="Avatar"
				innerClass={tw("w-12")}
			/>
			<Avatar
				src="https://img.daisyui.com/images/profile/demo/averagebulk@192.webp"
				alt="Avatar"
				innerClass={tw("w-12")}
			/>
			<Avatar innerClass={tw("bg-neutral text-neutral-content w-12")}>
				<span>+99</span>
			</Avatar>
		</AvatarGroup>
	</App>
</Story>

<Story name="Presence and Placeholder" asChild>
	<App lang="en">
		<div class="flex items-center gap-4">
			<Avatar
				presence="online"
				src="https://img.daisyui.com/images/profile/demo/gordon@192.webp"
				alt="Avatar"
				innerClass={tw("w-24 rounded-full")}
			/>
			<Avatar
				presence="offline"
				src="https://img.daisyui.com/images/profile/demo/idiotsandwich@192.webp"
				alt="Avatar"
				innerClass={tw("w-24 rounded-full")}
			/>
			<Avatar presence="online" innerClass={tw("bg-neutral text-neutral-content w-16 rounded-full")}>
				<span class="text-xl">AI</span>
			</Avatar>
			<Avatar innerClass={tw("bg-neutral text-neutral-content w-12 rounded-full")}>
				<span>SY</span>
			</Avatar>
		</div>
	</App>
</Story>

<Story
	name="Interactive"
	parameters={{docs: {disable: true}, controls: {disable: false}}}
	args={{presence: "online", innerClass: "w-24 rounded-full", mask: undefined}}
>
	{#snippet template(args)}
		<App lang="en">
			<Avatar
				src="https://img.daisyui.com/images/profile/demo/yellingcat@192.webp"
				alt="Avatar"
				presence={args.presence}
				innerClass={args.innerClass}
				mask={args.mask}
			/>
		</App>
	{/snippet}
</Story>
