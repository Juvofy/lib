import {mkdirSync, rmSync, writeFileSync} from "node:fs";
import {dirname, join} from "node:path";
import {fileURLToPath} from "node:url";
import {stripIndent} from "common-tags";

interface Emoji {
	emoji: string;
	group: number;
	order: number;
	version: number;
	name: string;
	skins?: {emoji: string; version: number; tone: number}[];
}

interface Annotation {
	name?: string;
	tags?: string[];
}

type AnnotationFile = Partial<
	Record<
		"annotations" | "annotationsDerived",
		{annotations?: Record<string, {default?: string[]; tts?: string[]}>}
	>
>;

const emojiVersion = "18.0";
const cldrVersion = "49.1.0";
const cldrUrl = `https://raw.githubusercontent.com/unicode-org/cldr-json/${cldrVersion}/cldr-json`;
const skinTones = ["\u{1F3FB}", "\u{1F3FC}", "\u{1F3FD}", "\u{1F3FE}", "\u{1F3FF}"];

const rootDir = dirname(dirname(fileURLToPath(import.meta.url)));
const outDir = join(rootDir, "src/components/controls/emoji");

async function fetchText(url: string): Promise<string> {
	const response = await fetch(url);
	if (!response.ok) {
		throw new Error(`${response.status} ${response.statusText}: ${url}`);
	}
	return response.text();
}

const withoutVariationSelector = (unicode: string) => unicode.replaceAll("️", "");

function parseEmojiTest(text: string): Emoji[] {
	const emoji: Emoji[] = [];
	const byUnicode = new Map<string, Emoji>();
	let group = -1;
	for (const line of text.split("\n")) {
		if (line.startsWith("# group:")) {
			group++;
			continue;
		}
		const match = /^[\dA-F ]+; (?:fully-qualified|component)\s+# (\S+) E(\d+\.\d+) (.+)$/.exec(line);
		if (!match) {
			continue;
		}
		const [, unicode = "", version = "", name = ""] = match;
		const tones = new Set([...unicode].filter(char => skinTones.includes(char)));
		const baseKey = withoutVariationSelector([...unicode].filter(char => !tones.has(char)).join(""));
		if (tones.size && baseKey) {
			const base = byUnicode.get(baseKey);
			const [tone] = tones;
			if (base && tone && tones.size === 1) {
				(base.skins ??= []).push({
					emoji: unicode,
					version: Number(version),
					tone: skinTones.indexOf(tone) + 1,
				});
			}
			continue;
		}
		const entry = {emoji: unicode, group, order: emoji.length + 1, version: Number(version), name};
		emoji.push(entry);
		byUnicode.set(withoutVariationSelector(unicode), entry);
	}
	return emoji;
}

async function fetchAnnotations(locale: string): Promise<Map<string, Annotation>> {
	const annotations = new Map<string, Annotation>();
	const clean = (list?: string[]) => list?.filter(item => item !== "↑↑↑");
	for (const [path, kind] of [
		["cldr-annotations-full/annotations", "annotations"],
		["cldr-annotations-derived-full/annotationsDerived", "annotationsDerived"],
	] as const) {
		const file = JSON.parse(
			await fetchText(`${cldrUrl}/${path}/${locale}/annotations.json`),
		) as AnnotationFile;
		for (const [key, value] of Object.entries(file[kind]?.annotations ?? {})) {
			annotations.set(withoutVariationSelector(key), {
				name: clean(value.tts)?.[0],
				tags: clean(value.default),
			});
		}
	}
	return annotations;
}

const annotationCache = new Map<string, Promise<Map<string, Annotation>>>();
function loadAnnotations(locale: string): Promise<Map<string, Annotation>> {
	let annotations = annotationCache.get(locale);
	if (!annotations) {
		annotations = fetchAnnotations(locale);
		annotationCache.set(locale, annotations);
	}
	return annotations;
}

async function fallbackChains(): Promise<(locale: string) => string[]> {
	const {supplemental} = JSON.parse(
		await fetchText(`${cldrUrl}/cldr-core/supplemental/parentLocales.json`),
	) as {
		supplemental: {parentLocales: {parentLocale: Record<string, string>}};
	};
	const parents = supplemental.parentLocales.parentLocale;
	return locale => {
		const chain: string[] = [];
		for (let current = locale; current !== "root";) {
			chain.push(current);
			current =
				parents[current] ??
				(current.includes("-") ? current.slice(0, current.lastIndexOf("-")) : "root");
		}
		return chain.includes("en") ? chain : [...chain, "en"];
	};
}

async function modernLocales(): Promise<string[]> {
	const {coverageLevels} = JSON.parse(await fetchText(`${cldrUrl}/cldr-core/coverageLevels.json`)) as {
		coverageLevels: Record<string, string>;
	};
	return Object.entries(coverageLevels)
		.filter(([locale, level]) => level === "modern" && !/-(?:[A-Z]{2}|\d{3})(?:-|$)/.test(locale))
		.map(([locale]) => locale)
		.sort();
}

const emoji = parseEmojiTest(
	await fetchText(`https://unicode.org/Public/${emojiVersion}.0/emoji/emoji-test.txt`),
);
const locales = await modernLocales();
const chainOf = await fallbackChains();

rmSync(outDir, {recursive: true, force: true});
mkdirSync(outDir, {recursive: true});

const written: string[] = [];
for (const locale of locales) {
	const chain = await Promise.all(chainOf(locale).map(loadAnnotations));
	const english = await loadAnnotations("en");
	const file = locale.toLowerCase();
	let fallbacks = 0;
	const data = emoji.map(({name, ...entry}) => {
		const key = withoutVariationSelector(entry.emoji);
		const annotations = chain.map(annotations => annotations.get(key));
		const localName = annotations.find(annotation => annotation?.name)?.name;
		if (!localName || chain.at(annotations.findIndex(annotation => annotation?.name)) === english) {
			fallbacks += locale === "en" ? 0 : 1;
		}
		const englishName = english.get(key)?.name ?? name;
		return {
			annotation: localName ?? englishName,
			tags: annotations.find(annotation => annotation?.tags)?.tags ?? [],
			shortcodes: [
				englishName
					.toLowerCase()
					.replace(/[^\p{L}\p{N}]+/gu, "_")
					.replace(/^_|_$/g, ""),
			],
			...entry,
		};
	});
	writeFileSync(
		join(outDir, `${file}.json`),
		`[\n${data.map(item => JSON.stringify(item)).join(",\n")}\n]\n`,
	);
	written.push(file);
	process.stdout.write(`${file}: ${data.length} emoji, ${fallbacks} names fall back to English\n`);
}

writeFileSync(
	join(outDir, "index.ts"),
	`${stripIndent`
		// Generated by scripts/generate-emoji-data.ts from Unicode Emoji ${emojiVersion} and CLDR ${cldrVersion}. Do not edit.
		export interface EmojiDataItem {
			annotation: string;
			tags: string[];
			shortcodes: string[];
			emoji: string;
			group: number;
			order: number;
			version: number;
			skins?: {emoji: string; version: number; tone: number}[];
		}

		export type EmojiData = EmojiDataItem[];

		export const emojiData = {
			${written.map(file => `${JSON.stringify(file)}: () => import("@juvofy/lib/components/controls/emoji/${file}.json"),`).join("\n\t\t\t")}
		} satisfies Record<string, () => Promise<{default: EmojiData}>>;
	`}\n`,
);
