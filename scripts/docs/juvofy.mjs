// Reads Juvofy Lib's own sources: components (props, class -> prop mapping) and Storybook stories
// (which are turned into standalone, live example components for the docs site).
import {readFileSync, readdirSync} from "node:fs";
import {basename, dirname, join, relative, resolve} from "node:path";
import {parse} from "svelte/compiler";
import ts from "typescript-classic";

const toPosix = path => path.replaceAll("\\", "/");

function walk(dir) {
	return readdirSync(dir, {withFileTypes: true}).flatMap(entry =>
		entry.isDirectory() ? walk(join(dir, entry.name)) : [join(dir, entry.name)],
	);
}

function scriptContent(source, ast, which) {
	const script = which === "module" ? ast.module : ast.instance;
	return script ? source.slice(script.content.start, script.content.end) : "";
}

function stringLiterals(text) {
	return [...text.matchAll(/"([^"]*)"|'([^']*)'/g)].map(m => m[1] ?? m[2]);
}

/**
 * Derives `class -> prop` from the patterns used by every component:
 * `const sizes = tw.prefixed("btn-xs", ...)` + `sizes(size)`, `tw.map({key: "class"})` + `map[prop]`,
 * and boolean modifiers written as `prop && "class"`.
 */
function classMapping(source) {
	const mapping = {};
	for (const [, name, args] of source.matchAll(/const\s+(\w+)\s*=\s*tw\.prefixed\(([\s\S]*?)\)/g)) {
		const classes = stringLiterals(args);
		const prop = new RegExp(`\\b${name}\\((\\w+)\\)`).exec(source)?.[1];
		if (!prop || classes.length === 0) {
			continue;
		}
		let prefix = 0;
		while (classes.every(c => c[prefix] === classes[0][prefix]) && prefix < classes[0].length) {
			prefix++;
		}
		for (const cls of classes) {
			mapping[cls] = {prop, value: cls.slice(prefix)};
		}
	}
	for (const [, name, body] of source.matchAll(/const\s+(\w+)\s*=\s*tw\.map\(\{([\s\S]*?)\}\)/g)) {
		const prop = new RegExp(`\\b${name}\\[(\\w+)\\]`).exec(source)?.[1];
		if (!prop) {
			continue;
		}
		for (const [, key, cls] of body.matchAll(/["']?([\w-]+)["']?\s*:\s*["']([^"']+)["']/g)) {
			for (const single of cls.split(/\s+/)) {
				mapping[single] = {prop, value: key};
			}
		}
	}
	for (const [, prop, cls] of source.matchAll(/\b(\w+)\s*&&\s*["']([\w:-]+)["']/g)) {
		mapping[cls] ??= {prop, value: true};
	}
	return mapping;
}

/** Exported types (module script) and exported functions (instance script) - the public API. */
function apiOf(moduleScript, instanceScript) {
	const pieces = [];
	const sourceFile = ts.createSourceFile("module.ts", moduleScript, ts.ScriptTarget.Latest, true);
	for (const statement of sourceFile.statements) {
		const exported = ts.getModifiers?.(statement)?.some(m => m.kind === ts.SyntaxKind.ExportKeyword);
		if (exported && (ts.isInterfaceDeclaration(statement) || ts.isTypeAliasDeclaration(statement))) {
			pieces.push(statement.getFullText(sourceFile).trim());
		}
	}
	const instance = ts.createSourceFile("instance.ts", instanceScript, ts.ScriptTarget.Latest, true);
	const methods = instance.statements
		.filter(s => ts.isFunctionDeclaration(s) && s.body)
		.filter(s => ts.getModifiers(s)?.some(m => m.kind === ts.SyntaxKind.ExportKeyword))
		.map(s => {
			const text = s.getText(instance);
			return `${text.slice(0, s.body.getStart(instance) - s.getStart(instance)).trim()};`;
		});
	if (methods.length > 0) {
		pieces.push(
			`// Methods - call them on the instance obtained with bind:this\n${methods.join("\n")}`,
		);
	}
	// Svelte script content is indented by one tab
	return pieces.join("\n\n").replace(/^\t/gm, "");
}

export function readComponents(rootDir) {
	const componentsDir = join(rootDir, "src/components");
	return walk(componentsDir)
		.filter(file => file.endsWith(".svelte"))
		.map(file => {
			const source = readFileSync(file, "utf8");
			const ast = parse(source, {modern: true});
			const path = toPosix(relative(componentsDir, file));
			return {
				name: basename(file, ".svelte"),
				category: path.split("/")[0],
				path: `src/components/${path}`,
				importPath: `@juvofy/lib/components/${path}`,
				mapping: classMapping(source),
				source,
				api: apiOf(scriptContent(source, ast, "module"), scriptContent(source, ast, "instance")),
			};
		});
}

function dedent(text) {
	const lines = text
		.replace(/^\s*\n/, "")
		.replace(/\s+$/, "")
		.split("\n");
	const indents = lines.filter(l => l.trim()).map(l => /^[\t ]*/.exec(l)[0].length);
	const min = Math.min(...indents);
	return lines.map(l => l.slice(min)).join("\n");
}

/** Same idea as `.storybook/preview.ts`: the `<App>` wrapper is plumbing, not part of the demo. */
function stripApp(markup) {
	const match = /^<App\b[^>]*>\n([\s\S]*)\n<\/App>$/.exec(markup);
	return match ? dedent(match[1]) : markup;
}

function attribute(node, name) {
	return node.attributes.find(a => a.type === "Attribute" && a.name === name);
}

function attributeSource(source, attr) {
	const value = Array.isArray(attr.value) ? attr.value[0] : attr.value;
	if (value?.type === "Text") {
		return JSON.stringify(value.data);
	}
	return source.slice(value.expression.start, value.expression.end);
}

/** Rewrites relative imports of a story so they work from any directory (`../App.svelte` -> `@juvofy/lib/App.svelte`). */
function absolutizeImports(code, storyFile, srcDir) {
	return code.replace(/(from\s+["'])(\.{1,2}\/[^"']+)(["'])/g, (_, start, specifier, end) => {
		const target = toPosix(relative(srcDir, resolve(dirname(storyFile), specifier)));
		return `${start}@juvofy/lib/${target}${end}`;
	});
}

/** Drops the Storybook-only parts (`defineMeta` import and call) of a story's module script. */
function stripStorybook(moduleScript) {
	const sourceFile = ts.createSourceFile("story.ts", moduleScript, ts.ScriptTarget.Latest, true);
	return sourceFile.statements
		.filter(
			s =>
				!s.getText(sourceFile).includes("@storybook/") &&
				!s.getText(sourceFile).includes("defineMeta"),
		)
		.map(s => s.getText(sourceFile))
		.join("\n");
}

/** Instance-script statements of a story file that a given story's markup actually references. */
function usedState(instanceScript, markup) {
	const sourceFile = ts.createSourceFile("instance.ts", instanceScript, ts.ScriptTarget.Latest, true);
	const used = sourceFile.statements.filter(statement => {
		const names = ts.isVariableStatement(statement)
			? statement.declarationList.declarations.map(d => d.name.getText(sourceFile))
			: [statement.name?.getText(sourceFile)];
		return names.some(name => name && new RegExp(`\\b${name}\\b`).test(markup));
	});
	const indent = text => `\t${dedent(text).replace(/\n/g, "\n\t")}`;
	return used.length ? ["", ...used.map(s => indent(s.getText(sourceFile)))] : [];
}

/** Import lines of a story's setup that the shown code uses (the `App` wrapper is stripped). */
function shownImports(setup, markup) {
	return [...setup.matchAll(/^import\s+(?:\{([^}]+)\}|(\w+))\s+from\s+["'][^"']+["'];?$/gm)]
		.filter(([, named, name]) => {
			const names = name
				? [name]
				: named.split(",").map(n =>
						n
							.trim()
							.split(/\s+as\s+/)
							.at(-1),
					);
			return names.some(n => n !== "App" && new RegExp(`\\b${n}\\b`).test(markup));
		})
		.map(([line]) => `\t${line}`);
}

const kebab = text =>
	text
		.replace(/([a-z0-9])([A-Z])/g, "$1-$2")
		.replace(/[^A-Za-z0-9]+/g, "-")
		.toLowerCase();

export function readStories(rootDir) {
	const srcDir = join(rootDir, "src");
	const storiesDir = join(srcDir, "stories");
	return readdirSync(storiesDir)
		.filter(file => file.endsWith(".stories.svelte"))
		.map(fileName => {
			const file = join(storiesDir, fileName);
			const source = readFileSync(file, "utf8");
			const ast = parse(source, {modern: true});
			const moduleScript = absolutizeImports(scriptContent(source, ast, "module"), file, srcDir);
			const instanceScript = scriptContent(source, ast, "instance");
			const title = /title:\s*["']([^"']+)["']/.exec(moduleScript)?.[1] ?? fileName;
			const imports = [
				...moduleScript.matchAll(
					/import\s+(\w+)\s+from\s+["']@juvofy\/lib\/components\/([^"']+)["']/g,
				),
			].map(([, name, path]) => ({name, path}));
			const setup = stripStorybook(moduleScript);
			// Snippets declared next to the stories (outside <Story>) are shared by them
			const sharedSnippets = ast.fragment.nodes
				.filter(node => node.type === "SnippetBlock")
				.map(node => ({name: node.expression.name, source: source.slice(node.start, node.end)}));
			const snippetsFor = markup =>
				sharedSnippets
					.filter(snippet => new RegExp(`\\b${snippet.name}\\b`).test(markup))
					.map(snippet => snippet.source);
			const stories = ast.fragment.nodes
				.filter(
					node =>
						node.type === "Component" &&
						node.name === "Story" &&
						// "Interactive" is a Storybook-only playground, not a docs example
						attributeSource(source, attribute(node, "name")) !== '"Interactive"',
				)
				.map(node => {
					const name = JSON.parse(attributeSource(source, attribute(node, "name")));
					const argsAttr = attribute(node, "args");
					// oxlint-disable-next-line no-new-func -- evaluates our own story's args literal
					const args = argsAttr
						? new Function(`return (${attributeSource(source, argsAttr)})`)()
						: {};
					const template = node.fragment.nodes.find(
						n => n.type === "SnippetBlock" && n.expression.name === "template",
					);
					const body = template ? template.body : node.fragment;
					const nodes = body.nodes.filter(n => !(n.type === "Text" && !n.data.trim()));
					const lineStart = nodes.length ? source.lastIndexOf("\n", nodes[0].start) + 1 : 0;
					let markup = nodes.length ? dedent(source.slice(lineStart, nodes.at(-1).end)) : "";
					markup = markup.replace(
						/\bargs\.(\w+)\b/g,
						(_, key) => JSON.stringify(args[key]) ?? "undefined",
					);
					return {name, id: kebab(name), markup};
				})
				.filter(story => story.markup);

			const storybookId = kebab(title.replaceAll("/", "-"));
			return {
				file: fileName,
				title,
				storybookId,
				imports,
				stories: stories.map(story => ({
					...story,
					storybookPath: `/story/${storybookId}--${story.id}`,
					// Live, standalone component rendered by the docs site
					component: [
						`<script lang="ts">`,
						setup,
						instanceScript.trim(),
						`</script>`,
						"",
						...snippetsFor(story.markup),
						story.markup,
						"",
					].join("\n"),
					// What the reader copies: used imports + the demo markup without the <App> wrapper
					code: [
						`<script lang="ts">`,
						...shownImports(setup, [...snippetsFor(story.markup), story.markup].join("\n")),
						...usedState(instanceScript, story.markup),
						`</script>`,
						"",
						...snippetsFor(story.markup).map(snippet => `${snippet}\n`),
						stripApp(story.markup),
					].join("\n"),
				})),
			};
		});
}
