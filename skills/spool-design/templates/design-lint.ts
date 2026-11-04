/**
 * The design system's paved path, held by the product's check script: UI code
 * takes its look from the token roles and the primitives, never from a colour
 * or a timing of its own.
 *
 * - `raw-colour`: a hex, rgb() or oklch() colour in UI code, where a role belongs.
 * - `ad-hoc-motion`: a duration or curve picked on the spot (`duration-150`,
 *   `ease-[…]`, `[transition:…]`), where the motion scale belongs.
 *
 * What the code already holds is allowed per file in `design-lint.allow.json`, and
 * an allowance only shrinks: a file over it fails, a file under it fails until
 * `--shrink` lowers it, so the debt is paid down and never borrowed again.
 *
 *   pnpm design:lint [--shrink]
 *
 * Fit the config block to the product, then leave the rest alone.
 */
import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, relative } from "node:path";

// --- config: fit to the product -------------------------------------------
const ROOT = join(import.meta.dirname, "..");
/** Folders holding UI code. */
const SCAN: readonly string[] = ["src"];
/** Files that are allowed to hold values: the theme itself, generated files. */
const EXEMPT: ReadonlySet<string> = new Set(["src/styles/theme.css"]);
// ---------------------------------------------------------------------------

type Rule = "raw-colour" | "ad-hoc-motion";
type Counts = Partial<Record<Rule, number>>;

const PATTERNS: Record<Rule, RegExp> = {
	"raw-colour": /(?<![\w&])#(?:[0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{3,4})(?![\w-])|\b(?:rgba?|oklch|hsla?)\(/g,
	"ad-hoc-motion": /(?<![\w-])(?:duration-(?:\d|\[)|ease-\[|\[transition:|\[animation:)/g,
};
const ALLOW = join(ROOT, "design-lint.allow.json");

/** Comments say what a colour or a timing is for; only code can draw one. */
const code = (source: string): string =>
	source.replace(/\/\*[\s\S]*?\*\//g, "").replace(/(^|[^:"'`\\])\/\/[^\n]*/g, "$1");

function scan(source: string): Counts {
	const text = code(source);
	const found: Counts = {};
	for (const rule of Object.keys(PATTERNS) as Rule[]) {
		const count = [...text.matchAll(PATTERNS[rule])].length;
		if (count > 0) found[rule] = count;
	}
	return found;
}

function files(): string[] {
	return SCAN.flatMap((dir) =>
		existsSync(join(ROOT, dir))
			? readdirSync(join(ROOT, dir), { recursive: true, withFileTypes: true })
					.filter(
						(entry) => entry.isFile() && /\.(tsx?|css)$/.test(entry.name) && !/\.test\.tsx?$/.test(entry.name),
					)
					.map((entry) => relative(ROOT, join(entry.parentPath, entry.name)))
			: [],
	).filter((path) => !EXEMPT.has(path) && !path.includes("node_modules"));
}

function main(shrink: boolean): number {
	const now: Record<string, Counts> = {};
	for (const path of files()) {
		const found = scan(readFileSync(join(ROOT, path), "utf8"));
		if (Object.keys(found).length > 0) now[path] = found;
	}
	if (!existsSync(ALLOW)) {
		writeFileSync(ALLOW, `${JSON.stringify(now, null, "\t")}\n`);
		console.log(`design lint: first run, today's debt allowed in ${relative(ROOT, ALLOW)}`);
		return 0;
	}
	const allowed: Record<string, Counts> = JSON.parse(readFileSync(ALLOW, "utf8"));
	const problems: string[] = [];
	for (const path of new Set([...Object.keys(now), ...Object.keys(allowed)])) {
		for (const rule of Object.keys(PATTERNS) as Rule[]) {
			const has = now[path]?.[rule] ?? 0;
			const may = allowed[path]?.[rule] ?? 0;
			if (has > may) problems.push(`${path}: ${has} ${rule}, allowed ${may}; use a token`);
			else if (has < may && !shrink)
				problems.push(`${path}: ${has} ${rule}, allowed ${may}; run \`pnpm design:lint --shrink\``);
		}
	}
	if (shrink) {
		const lowered = Object.fromEntries(
			Object.entries(allowed).flatMap(([path, counts]) => {
				const kept = Object.fromEntries(
					(Object.keys(counts) as Rule[])
						.map((rule) => [rule, Math.min(counts[rule] ?? 0, now[path]?.[rule] ?? 0)] as const)
						.filter(([, count]) => count > 0),
				);
				return Object.keys(kept).length > 0 ? [[path, kept]] : [];
			}),
		);
		writeFileSync(ALLOW, `${JSON.stringify(lowered, null, "\t")}\n`);
	}
	const over = problems.filter((line) => line.endsWith("use a token"));
	for (const line of shrink ? over : problems) console.error(`design lint: ${line}`);
	return (shrink ? over : problems).length === 0 ? 0 : 1;
}

if (process.argv[1] === import.meta.filename) process.exitCode = main(process.argv.includes("--shrink"));
