# Introduction

Juvofy Lib (`@juvofy/lib`) is a typed Svelte 5 implementation of [daisyUI](https://daisyui.com) with
Vite plugins and TypeScript utilities. It ships `.svelte` sources instead of compiled JavaScript, so your bundler
compiles them with your app.

## How the library relates to daisyUI

daisyUI is a set of CSS class names for Tailwind CSS (`btn`, `btn-primary`, `card`, …). Juvofy Lib builds on it in three ways:

1. `@juvofy/lib/app.tw.css` imports Tailwind CSS and the daisyUI plugin, so every daisyUI class and theme works
   in your project, whether or not you use the Svelte components.
2. Svelte components wrap daisyUI components. `<Button variant="primary" size="lg">` renders
   `<button class="btn btn-primary btn-lg">`, and modifier classes become typed props with autocompletion.
3. Some components add behavior that daisyUI can't provide with CSS alone: an imperative `Dialog`, a toast queue,
   `Combobox`, `DatePicker`, `FileUploader`, `ContextMenu`, `FileTree`, a reactive `Countdown`, and `Pagination`.

You can mix all three in one page, for example a `<Card>` component next to a hand-written `<div class="glass">`.

## How these docs are organized

This site mirrors the daisyUI documentation, and a script generates it from the daisyUI sources (see
[Contributing & docs](/docs/contributing/)). A component page has these sections:

| Section             | What it tells you                                                               |
| ------------------- | ------------------------------------------------------------------------------- |
| Use with Juvofy Lib | The Svelte components for the page: import path, Storybook link, props, and API |
| Class names         | All daisyUI classes, with the Juvofy prop that produces each one                |
| Svelte examples     | Live examples rendered by Juvofy components, taken from the Storybook stories   |
| daisyUI examples    | The original daisyUI HTML examples, which work as-is in Svelte markup           |

A page shows Class names, Svelte examples, and daisyUI examples only when it has content for them. Components
without a Svelte counterpart still get a page; use their classes directly. The sidebar lists components that
exist only in Juvofy Lib under Juvofy extras.

## Storybook

Storybook (linked in the top menu) has controls for every prop. The Svelte examples on this site come from the
Storybook stories.

## Next steps

- [Install](/docs/install/) the library and set up CSS and Vite.
- Learn the conventions in [Use with Juvofy](/docs/use/).
- Browse the [components](/components/).
