// Every skill tells the Stager server which plugin version it is, so the
// server can say when a newer one is out. Check those match plugin.json.
// Run: node scripts/check-version.mjs
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const root = new URL('../plugins/stager/', import.meta.url).pathname;
const { version } = JSON.parse(readFileSync(join(root, '.claude-plugin/plugin.json'), 'utf8'));
let failed = false;

for (const skill of readdirSync(join(root, 'skills'))) {
  const file = join(root, 'skills', skill, 'SKILL.md');
  const text = readFileSync(file, 'utf8');
  const found = [...text.matchAll(/`plugin_version` set to "([^"]+)"/g)].map((m) => m[1]);
  if (found.length === 0) {
    console.error(`${skill}: doesn't send plugin_version to get_stage_authoring_guide`);
    failed = true;
  }
  for (const v of found.filter((v) => v !== version)) {
    console.error(`${skill}: says plugin_version "${v}", but plugin.json is ${version}`);
    failed = true;
  }
}

if (failed) process.exit(1);
console.log(`All skills send plugin_version ${version}.`);
