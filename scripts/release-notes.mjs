#!/usr/bin/env node
// Release notes for the version in package.json, taken from CHANGELOG.md.
//
//   node scripts/release-notes.mjs            print the notes, exit 0
//   node scripts/release-notes.mjs --version  print the version only, exit 0
//
// Exit 3 when CHANGELOG.md has no "## <version>" heading: that version is not
// released yet, so the release workflow does nothing. No dependencies.
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(fileURLToPath(new URL(".", import.meta.url)), "..");
const REPO = "https://github.com/Aries-Labs-HQ/AlkaFrost-AI-MCP";

/** The body of the "## <version>" section, or null when there is none. */
export function changelogSection(changelog, version) {
  const lines = changelog.split("\n");
  const esc = version.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const start = lines.findIndex((l) => new RegExp(`^## ${esc}(\\s|$)`).test(l));
  if (start < 0) return null;
  const rest = lines.slice(start + 1);
  const end = rest.findIndex((l) => /^## /.test(l));
  return (end < 0 ? rest : rest.slice(0, end)).join("\n").trim();
}

export function releaseNotes(changelog, version) {
  const section = changelogSection(changelog, version);
  if (section === null) return null;
  return [
    "AlkaFrost is a free, open-source MCP server that makes your coding agent fluent in Alkanes and SUBFROST: official docs, live chain reads with your own SUBFROST API key, and contract scaffolds. It runs on your machine and is read-only: it never signs, broadcasts or handles keys.",
    "",
    "### Install this release",
    "",
    "```bash",
    `git clone --branch v${version} ${REPO}.git`,
    "cd AlkaFrost-AI-MCP",
    "npm install",
    "npm run build",
    "```",
    "",
    `Then connect your MCP client as the [README](${REPO}#3-connect-your-mcp-client) shows. Get a SUBFROST API key at [api.subfrost.io](https://api.subfrost.io/auth/signup?ref=73084DAD): the link gives you 50% off your first month, and we earn nothing from it.`,
    "",
    `## What is in ${version}`,
    "",
    section,
    "",
  ].join("\n");
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const { version } = JSON.parse(readFileSync(join(ROOT, "package.json"), "utf8"));
  if (!/^\d+\.\d+\.\d+$/.test(version)) {
    console.error(`release-notes: package.json version "${version}" is not x.y.z`);
    process.exit(1);
  }
  if (process.argv.includes("--version")) {
    process.stdout.write(`${version}\n`);
    process.exit(0);
  }
  const notes = releaseNotes(readFileSync(join(ROOT, "CHANGELOG.md"), "utf8"), version);
  if (notes === null) {
    console.error(`release-notes: CHANGELOG.md has no "## ${version}" section; not released`);
    process.exit(3);
  }
  process.stdout.write(notes);
}
