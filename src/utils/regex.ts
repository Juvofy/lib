type FlagChar = "d" | "g" | "i" | "m" | "s" | "u" | "v" | "y";

/** Resolves to `F` when it is a valid combination of RegExp flags (known, unique, not both `u` and `v`), otherwise `never`. */
export type Flags<F extends string, Seen extends string = ""> = F extends ""
	? "u" extends Seen
		? "v" extends Seen
			? never
			: F
		: F
	: F extends `${infer C}${infer Rest}`
		? C extends FlagChar
			? C extends Seen
				? never
				: [Flags<Rest, Seen | C>] extends [never]
					? never
					: F
			: never
		: never;

/**
 * Escapes regex special characters in `string` so it can be safely embedded inside a `RegExp`
 * pattern (outside of a character class) and matched literally.
 *
 * In Unicode mode (`u` or `v`) only syntax characters may be escaped - escaping anything else is
 * a `SyntaxError`. Without them, `-` is escaped too, which also makes the result safe inside
 * a character class (`[...]`).
 */
function escapeRegexPart(string: string, unicode: boolean): string {
	return string.replace(unicode ? /[.*+?^${}()|[\]\\/]/gu : /[.*+?^${}()|[\]\\/-]/gu, "\\$&");
}

/**
 * Builds a `RegExp` from parts that are either inserted as-is (`raw`) or matched literally (`escape`).
 *
 * @param flags Flags of the resulting regex; invalid combinations (unknown, duplicate, `u` + `v`) are a type error.
 * @param parts Pattern pieces, concatenated in order.
 *
 * @example
 * ```ts
 * regex("gi", {escape: "a.b*c"}, {raw: "\\d+"}); // /a\.b\*c\d+/gi
 * ```
 */
export function regex<const F extends string>(
	flags: F & Flags<F>,
	...parts: ({raw: string} | {escape: string})[]
): RegExp {
	const unicode = /[uv]/u.test(flags);
	return new RegExp(
		parts.map(part => ("raw" in part ? part.raw : escapeRegexPart(part.escape, unicode))).join(""),
		flags,
	);
}
