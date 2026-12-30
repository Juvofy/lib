// Configuration of the documentation generator (scripts/generate-docs.ts).

/**
 * Juvofy component -> daisyUI component page (slug of daisyui.com/components/<slug>/).
 * Components not listed here are matched by kebab-case name (`RadialProgress` -> `radial-progress`)
 * or, failing that, by the story that showcases them. `null` = Juvofy-only component, documented
 * on its own page under "Juvofy extras".
 */
export const componentPages = {
	Dialog: "modal",
	SpeedDial: "fab",
	Slider: "range",
	DoubleRangeSlider: "range",
	Field: "input",
	FileUploader: "file-input",
	DatePicker: "calendar",
	RotatingTexts: "text-rotate",
	Tabs: "tab",
	Tab: "tab",
	Hover3D: "hover-3d",
	ChatBubble: "chat",
	Stats: "stat",
	Step: "steps",
	AvatarGroup: "avatar",
	ListRow: "list",
	CountdownDigit: "countdown",
	AccordionGroup: "accordion",
	TimelineItem: "timeline",
	CarouselItem: "carousel",
	DockItem: "dock",
	MenuItem: "menu",
	JoinItem: "join",
	Combobox: null,
	EmojiPicker: null,
	FileTree: null,
	ContextMenu: null,
	ContextMenuOption: null,
	Heading: null,
	Time: null,
	GenericElement: null,
	Shiki: null,
	Svg: null,
};

/** Descriptions of the Juvofy-only components (daisyUI pages bring their own). */
export const extraDescriptions = {
	Combobox: "Searchable select: a text input with a filtered dropdown of options.",
	EmojiPicker:
		"Button that opens a searchable emoji picker (emoji-picker-element) in a popover, styled by the daisyUI theme.",
	FileTree: "Collapsible tree of folders and files with file-type icons, built on daisyUI menu.",
	ContextMenu: "Right-click menu with nested submenus, positioned inside the viewport.",
	ContextMenuOption: "A single option (or submenu opener) of a ContextMenu.",
	Heading: "Renders `<h1>`-`<h6>` from a numeric `level` prop.",
	Time: "Locale-aware `<time>` element for Temporal instants, dates and times.",
	GenericElement: "Renders any HTML element by tag name, with transitions and a bindable element.",
	Shiki: "Ahead-of-time highlighted code block, produced by the `?shiki` import query.",
	Svg: "Inlined, de-duplicated SVG icon, produced by the `?icon` import query.",
};

/** Hand-written Juvofy guides in docs/content/<slug>.md (or `file`, relative to the repo root), in sidebar order. */
export const guides = [
	{slug: "intro", title: "Introduction"},
	{slug: "install", title: "Install"},
	{slug: "use", title: "Use with Juvofy"},
	{slug: "app", title: "App, Dialog & Toast"},
	{slug: "customize", title: "Customize components"},
	{slug: "vite-plugins", title: "Vite plugins"},
	{slug: "utilities", title: "Utilities"},
	{slug: "contributing", title: "Contributing & docs"},
	{slug: "changelog", title: "Changelog", file: "CHANGELOG.md"},
];

/** daisyUI guides imported from the submodule (daisyui.com/docs/<slug>/), in sidebar order. */
export const daisyGuides = [
	"colors",
	"themes",
	"customize",
	"config",
	"utilities",
	"base",
	"layout-and-typography",
];

/** Additional daisyUI pages a component is also documented on. */
export const extraComponentPages = {
	Field: ["validator"],
	FileTree: ["menu"],
};
