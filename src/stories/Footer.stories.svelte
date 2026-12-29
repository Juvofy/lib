<script module>
	import {defineMeta} from "@storybook/addon-svelte-csf";
	import Footer from "@juvofy/lib/components/layout/Footer.svelte";
	import Link from "@juvofy/lib/components/navigation/Link.svelte";
	import App from "../App.svelte";

	const {Story} = defineMeta({
		title: "Layout/Footer",
		argTypes: {
			direction: {control: "radio", options: ["vertical", "horizontal"]},
			centered: {control: "boolean"},
		},
	});
</script>

<Story name="Columns" asChild>
	<App lang="en">
		<Footer direction="horizontal" class="bg-neutral text-neutral-content p-10">
			<nav>
				<h6 class="footer-title">Services</h6>
				<Link hover href="#branding">Branding</Link>
				<Link hover href="#design">Design</Link>
				<Link hover href="#marketing">Marketing</Link>
			</nav>
			<nav>
				<h6 class="footer-title">Company</h6>
				<Link hover href="#about">About us</Link>
				<Link hover href="#contact">Contact</Link>
				<Link hover href="#jobs">Jobs</Link>
			</nav>
			<nav>
				<h6 class="footer-title">Legal</h6>
				<Link hover href="#terms">Terms of use</Link>
				<Link hover href="#privacy">Privacy policy</Link>
			</nav>
		</Footer>
	</App>
</Story>

<Story name="Centered" asChild>
	<App lang="en">
		<Footer centered direction="horizontal" class="bg-base-300 text-base-content p-4">
			<aside>
				<p>Copyright © 2026 - All rights reserved</p>
			</aside>
		</Footer>
	</App>
</Story>

<Story name="Vertical" asChild>
	<App lang="en">
		<Footer direction="vertical" class="bg-base-200 text-base-content p-10">
			<nav>
				<h6 class="footer-title">Company</h6>
				<Link hover href="#about">About us</Link>
				<Link hover href="#contact">Contact</Link>
			</nav>
			<nav>
				<h6 class="footer-title">Legal</h6>
				<Link hover href="#terms">Terms of use</Link>
				<Link hover href="#privacy">Privacy policy</Link>
			</nav>
		</Footer>
	</App>
</Story>

<Story name="With aside" asChild>
	<App lang="en">
		<Footer direction="horizontal" class="bg-base-200 text-base-content p-10">
			<aside>
				<p class="font-bold">Juvofy Ltd.</p>
				<p>Providing reliable components since 2026</p>
			</aside>
			<nav>
				<h6 class="footer-title">Social</h6>
				<Link hover href="#x">X</Link>
				<Link hover href="#github">GitHub</Link>
			</nav>
		</Footer>
	</App>
</Story>

<Story
	name="Interactive"
	parameters={{docs: {disable: true}, controls: {disable: false}}}
	args={{direction: "horizontal", centered: false}}
>
	{#snippet template(args)}
		<App lang="en">
			<Footer direction={args.direction} centered={args.centered} class="bg-base-200 p-10">
				<nav>
					<h6 class="footer-title">Services</h6>
					<Link hover href="#branding">Branding</Link>
					<Link hover href="#design">Design</Link>
				</nav>
				<nav>
					<h6 class="footer-title">Company</h6>
					<Link hover href="#about">About us</Link>
					<Link hover href="#contact">Contact</Link>
				</nav>
			</Footer>
		</App>
	{/snippet}
</Story>
