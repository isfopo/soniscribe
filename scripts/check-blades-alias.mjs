#!/usr/bin/env node
/**
 * Validates src/lib/styles/alias.css against the installed @sveti/blades
 * package. Blades is imported directly by src/app.css
 * (`@sveti/blades/css/layered/blades.layered.css`) — there is intentionally
 * no vendored copy in the repo.
 *
 * If Blades renames or removes a --pico-* variable we alias, our override
 * silently stops being read — a failure that is visual, not syntactic, so
 * check/lint/build would never catch it. This script fails loudly instead.
 *
 * Runs via `npm run setup` (npm i && check:blades) — i.e. right after any
 * Blades version change — or directly: `npm run check:blades`.
 */
import { createRequire } from 'node:module';
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const ALIAS = resolve(root, 'src/lib/styles/alias.css');
// Keep in sync with the blades @import path in src/app.css (plain comment:
// TypeScript parses "@import" inside /** */ JSDoc as its import-type tag).
const LAYERED = 'css/layered/blades.layered.css';

/**
 * @param {string} message
 * @returns {never}
 */
function fail(message) {
	console.error(`check:blades ✗ ${message}`);
	process.exit(1);
}

/**
 * @param {string} path
 * @returns {{ version: string }}
 */
function readPackageJson(path) {
	// eslint-disable-next-line @typescript-eslint/no-unsafe-return -- JSON.parse is untyped by design; the @returns above is the type contract for this file
	return JSON.parse(readFileSync(path, 'utf8'));
}

// --- locate the installed package -------------------------------------------------
const pkgJsonPath = (() => {
	try {
		return createRequire(import.meta.url).resolve('@sveti/blades/package.json');
	} catch {
		const fallback = resolve(root, 'node_modules/@sveti/blades/package.json');
		return existsSync(fallback) ? fallback : null;
	}
})();
if (!pkgJsonPath) {
	fail('@sveti/blades is not installed — run `npm i` first (or `npm run setup`).');
}

const pkg = readPackageJson(pkgJsonPath);
const layeredPath = join(dirname(pkgJsonPath), LAYERED);
if (!existsSync(layeredPath)) {
	fail(
		`expected node_modules/@sveti/blades/${LAYERED} to exist — Blades' package layout changed; update the @import in src/app.css (and LAYERED here).`
	);
}

// --- validate the alias layer against upstream -------------------------------------
const aliasCss = readFileSync(ALIAS, 'utf8');
const vendorCss = readFileSync(layeredPath, 'utf8');
// every --pico-* name mentioned in alias.css (comments included; bare
// "--pico-*" wildcards are skipped by requiring at least one name char)
const names = [...new Set(aliasCss.match(/--pico-[a-z0-9-]+/g) ?? [])];

const errors = [];
const warnings = [];
for (const name of names) {
	// definition: `--name:` (a prefix like --name-other does not match \s*: )
	const defined = new RegExp(`${name}\\s*:`).test(vendorCss);
	// any standalone occurrence: `--name` not followed by another name char
	const referenced = new RegExp(`${name}(?![a-z0-9-])`).test(vendorCss);
	if (!referenced) {
		errors.push(
			`${name} no longer appears upstream — Blades renamed or removed it, so our override is dead. Update alias.css (and re-check what replaced it).`
		);
	} else if (!defined) {
		warnings.push(
			`${name} is referenced upstream but has no default definition — our alias supplies the value; verify it is still the right variable.`
		);
	}
}

if (warnings.length > 0) {
	console.warn(`check:blades ! alias.css warnings (${warnings.length}):`);
	for (const w of warnings) console.warn(`  - ${w}`);
}
if (errors.length > 0) {
	console.error(`check:blades ✗ alias.css validation failed (${errors.length}):`);
	for (const e of errors) console.error(`  - ${e}`);
	process.exit(1);
}
console.log(
	`check:blades ✓ @sveti/blades@${pkg.version} (${LAYERED}) — alias.css: ${names.length} --pico-* names validated`
);
