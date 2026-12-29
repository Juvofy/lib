import {readFile} from "node:fs/promises";
import {DomParser} from "@thednp/domparser/dom-parser";
import type {Plugin} from "vite";
import type {Props} from "@juvofy/lib/components/aot/Svg.types.js";
import {type AOTPluginContext, createAOTComponentPlugin} from "./createAOTComponentPlugin.js";

// Icons are trusted build-time assets: keep <style>, href, etc. (the defaults would strip them).
const parser = DomParser({filterTags: [], filterAttrs: []});

/**
 * Not all <svg> attributes are supported by <symbol>
 * See https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Element/symbol#attributes
 * and https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Element/svg#attributes
 */
const bannedAttributeNames = ["version", "baseProfile"];

export function svgPlugin(param: string): Plugin {
	let iconId = 0;

	return createAOTComponentPlugin({
		param,
		source: "@juvofy/lib/components/aot/Svg",
		async getVariables(ctx: AOTPluginContext): Promise<Props["vars"]> {
			const rawContent = await readFile(ctx.id, "utf-8");
			const svg = parser.parseFromString(rawContent).root.querySelector("svg");

			if (!svg) {
				throw new SyntaxError("Invalid SVG File: Missing root <svg> tag.");
			}

			for (const banned of bannedAttributeNames) {
				svg.removeAttribute(banned);
			}

			return {
				attributes: Object.fromEntries(svg.attributes),
				fileId: `svg${--iconId}`,
				raw: svg.innerHTML,
			};
		},
		name: "svelte-svg-plugin",
	});
}
