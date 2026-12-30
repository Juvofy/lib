import {defineConfig} from "oxfmt";

export default defineConfig({
	svelte: true,
	useTabs: true,
	tabWidth: 4,
	printWidth: 108,
	bracketSpacing: false,
	arrowParens: "avoid",
	quoteProps: "consistent",
	sortPackageJson: {
		sortScripts: true,
	},
	sortTailwindcss: {
		functions: ["tw"],
	},
	sortImports: {
		internalPattern: ["@juvofy/lib/"],
		newlinesBetween: false,
		customGroups: [
			{
				groupName: "dollar-prefixed",
				elementNamePattern: ["$*"],
			},
		],
		groups: ["builtin", "external", "dollar-prefixed", "internal", "parent", ["sibling", "index"]],
	},
	overrides: [
		{
			files: ["*.yml", "*.yaml"],
			options: {useTabs: false, tabWidth: 2},
		},
	],
	ignorePatterns: [
		"pnpm-lock.yaml",
		"src/stories/utils/*.generated.mdx",
		"src/components/controls/emoji/*.json",
		"docs/daisyui/**",
		"docs/src/generated/**",
		"docs/dist/**",
		".claude/**",
		".claude-flow/**",
		".swarm/**",
		".agents/**",
	],
});
