/**
 * The canvas draws with the code's system, never a copy kept by hand: this writes
 * the product's theme into `design/shared/tokens.css` and its primitives, with
 * every file they import, into `design/shared/system/`. Run it once a change to
 * the system is on main; `--check` names what has drifted and changes nothing.
 *
 *   pnpm design:sync [--check]
 *
 * Fit the config block to the product, then leave the rest alone.
 */
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, relative } from "node:path";

// --- config: fit to the product -------------------------------------------
/** The repo root, relative to this file. */
const ROOT = join(import.meta.dirname, "..");
/** The folder the primitives' own imports are resolved under; paths below `system/` mirror it. */
const SRC = "src";
/** The product's theme, written as `tokens.css`; extra stylesheets copied beside it. */
const THEME = "src/styles/theme.css";
const EXTRA_CSS: readonly string[] = [];
/** The primitives' folder: every non-test `.ts`/`.tsx` in it, and what each imports relatively. */
const PRIMITIVES = "src/components/ui";
/** Import specifiers the canvas resolves differently, rewritten on the way in. */
const REWRITE: Readonly<Record<string, string>> = { "@/lib/utils": "shared/lib/utils" };
// ---------------------------------------------------------------------------

const SHARED = "design/shared";
const SYSTEM = `${SHARED}/system`;
const header = (from: string, comment: "css" | "ts"): string =>
	comment === "css"
		? `/* Written by \`pnpm design:sync\` from ${from}: edit it there. */\n`
		: `// Written by \`pnpm design:sync\` from ${from}: edit it there.\n`;

function rewrite(source: string): string {
	return source.replace(/from "([^"]+)"/g, (whole, spec: string) => {
		const to = REWRITE[spec];
		return to === undefined ? whole : `from "${to}"`;
	});
}

/** The primitives and every source file they import relatively, each once. */
function code(): string[] {
	const dir = join(ROOT, PRIMITIVES);
	const todo = existsSync(dir)
		? readdirSync(dir)
				.filter((name) => /\.tsx?$/.test(name) && !/\.test\.tsx?$/.test(name))
				.map((name) => join(dir, name))
		: [];
	const seen = new Set<string>();
	for (let file = todo.pop(); file !== undefined; file = todo.pop()) {
		if (seen.has(file)) continue;
		seen.add(file);
		for (const [, spec] of readFileSync(file, "utf8").matchAll(/from "(\.{1,2}\/[^"]+)"/g)) {
			const base = join(dirname(file), spec ?? "");
			const found = [".tsx", ".ts", "/index.tsx", "/index.ts"]
				.map((ext) => base + ext)
				.find((path) => existsSync(path));
			if (found === undefined)
				throw new Error(`design sync: ${relative(ROOT, file)} imports ${spec}, which is not a file`);
			todo.push(found);
		}
	}
	return [...seen].sort();
}

/** Every synced file, by its path under the repo root, with what it should hold. */
export function synced(): Map<string, string> {
	const files = new Map<string, string>([
		[`${SHARED}/tokens.css`, header(THEME, "css") + readFileSync(join(ROOT, THEME), "utf8")],
	]);
	for (const css of EXTRA_CSS) {
		files.set(`${SHARED}/${css.split("/").at(-1)}`, header(css, "css") + readFileSync(join(ROOT, css), "utf8"));
	}
	for (const file of code()) {
		const from = relative(join(ROOT, SRC), file);
		files.set(`${SYSTEM}/${from}`, header(`${SRC}/${from}`, "ts") + rewrite(readFileSync(file, "utf8")));
	}
	return files;
}

/** Files under the system folder that no longer come from the code. */
function strays(want: Map<string, string>): string[] {
	const dir = join(ROOT, SYSTEM);
	if (!existsSync(dir)) return [];
	return readdirSync(dir, { recursive: true, withFileTypes: true })
		.filter((entry) => entry.isFile())
		.map((entry) => relative(ROOT, join(entry.parentPath, entry.name)))
		.filter((path) => !want.has(path));
}

/** The synced files whose canvas copy differs from the code's, and the strays to delete. */
export function drift(): string[] {
	const want = synced();
	return [
		...[...want]
			.filter(([path, text]) => !existsSync(join(ROOT, path)) || readFileSync(join(ROOT, path), "utf8") !== text)
			.map(([path]) => path),
		...strays(want),
	];
}

function main(check: boolean): number {
	if (!existsSync(join(ROOT, "design"))) {
		console.error("design sync: no design/ here; run `spool init` first");
		return 1;
	}
	const stale = drift();
	if (check) {
		if (stale.length === 0) return 0;
		console.error(
			`design sync: the canvas has drifted from the code in ${stale.join(", ")}; run \`pnpm design:sync\``,
		);
		return 1;
	}
	const want = synced();
	for (const path of stale) {
		const text = want.get(path);
		if (text === undefined) {
			rmSync(join(ROOT, path));
			continue;
		}
		mkdirSync(dirname(join(ROOT, path)), { recursive: true });
		writeFileSync(join(ROOT, path), text);
	}
	console.log(stale.length === 0 ? "design sync: the canvas is in step" : `design sync: wrote ${stale.join(", ")}`);
	return 0;
}

if (process.argv[1] === import.meta.filename) process.exitCode = main(process.argv.includes("--check"));
