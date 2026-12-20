// The release workflow publishes only what CHANGELOG.md says was released.
import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { ROOT } from "./helpers.mjs";
import { changelogSection, releaseNotes } from "../scripts/release-notes.mjs";

const SAMPLE = `# Changelog

## Unreleased

- next thing

## 1.2.0 — 2027-01-01

### Fixes
- a fix

## 1.1.0 — 2026-12-01

- older
`;

test("the section for a version stops at the next heading", () => {
  assert.equal(changelogSection(SAMPLE, "1.2.0"), "### Fixes\n- a fix");
  assert.equal(changelogSection(SAMPLE, "1.1.0"), "- older");
});

test("a version with no heading, or only a prefix match, is not released", () => {
  assert.equal(changelogSection(SAMPLE, "1.3.0"), null);
  assert.equal(changelogSection(SAMPLE, "1.2"), null);
  assert.equal(releaseNotes(SAMPLE, "9.9.9"), null);
});

test("the notes pin the install to the release tag", () => {
  const notes = releaseNotes(SAMPLE, "1.2.0");
  assert.match(notes, /git clone --branch v1\.2\.0 /);
  assert.match(notes, /## What is in 1\.2\.0\n\n### Fixes\n- a fix/);
});

test("package.json's version has its own CHANGELOG section", () => {
  const { version } = JSON.parse(readFileSync(join(ROOT, "package.json"), "utf8"));
  assert.ok(changelogSection(readFileSync(join(ROOT, "CHANGELOG.md"), "utf8"), version), `CHANGELOG.md needs "## ${version}"`);
  const out = execFileSync(process.execPath, [join(ROOT, "scripts", "release-notes.mjs")]).toString();
  assert.match(out, new RegExp(`--branch v${version.replace(/\./g, "\\.")} `));
});
