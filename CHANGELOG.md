# Changelog

All notable changes to Juvofy Lib are documented here.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.1.0] - 2026-12-30

### Added

- `EmojiPicker`: a button that opens a searchable emoji picker (`emoji-picker-element`) in a popover, styled by the daisyUI theme. It binds the chosen emoji to `value`, follows the app locale and ships emoji data for over 100 languages, loaded on demand. The data is also exported as `@juvofy/lib/components/controls/emoji/*.json`.

### Changed

- Replaced the `emoji-picker` and `emoji-picker-element-data` dependencies with `emoji-picker-element`.
- npm releases are published with trusted publishing (OIDC) instead of a token.

## [0.0.1] - 2026-12-30

### Added

- The changelog is published on the documentation site under Docs → Changelog, and the version in the home page footer links to it.

### Changed

- daisyUI is now a peer dependency (`^5.6.0`) instead of a regular dependency, so apps control their own daisyUI version.
- Tailwind CSS is now a peer dependency (`^4.0.0`) as well. Install both next to the library: `pnpm add @juvofy/lib daisyui tailwindcss`.
- Moved the build-only packages `@sveltejs/package` and `@types/common-tags` to dev dependencies.
- Components use Svelte declaration tags (`{const x = $derived(y)}`) instead of the deprecated `{@const}`. Apps must compile them with Svelte 5.63 or newer.
- Raised the minimum versions of runtime dependencies, including `svelte` to `^5.63.0` and `shiki` to `^4.8.2`.

### Security

- Fixed all 24 advisories reported by `pnpm audit` (3 critical, 9 high, 10 moderate, 2 low) by updating dependencies within their current major versions: `devalue`, `vite`, `storybook`, `ws`, `semver`, `source-map-js`, `es-toolkit` and `postcss-selector-parser`.
- Overrode `postcss-selector-parser` to `^6.1.6` for `@tailwindcss/typography`, which pins a vulnerable version.
- Updated the pinned package manager to `pnpm@12.31.0`.

## [0.0.0]

- Initial release.

[0.1.0]: https://github.com/Juvofy/lib/compare/v0.0.1...v0.1.0
[0.0.1]: https://github.com/Juvofy/lib/compare/v0.0.0...v0.0.1
[0.0.0]: https://github.com/Juvofy/lib/releases/tag/v0.0.0
