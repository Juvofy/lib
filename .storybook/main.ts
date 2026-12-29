import type {StorybookConfig} from "@storybook/svelte-vite";

// Vite plugins and aliases come from vite.config.ts, which Storybook loads itself.
const config: StorybookConfig = {
	stories: ["../src/stories/**/*.stories.svelte", "../src/stories/**/*.mdx"],
	docs: {
		defaultName: "Docs",
	},
	addons: ["@storybook/addon-svelte-csf", "@storybook/addon-docs"],
	framework: {
		name: "@storybook/svelte-vite",
		options: {},
	},
};

export default config;
