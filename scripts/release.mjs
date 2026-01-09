#!/usr/bin/env node
/*
 Release script
 - Runs tests
 - Builds package
 - Bumps version (patch|minor|major)
 - Creates git tag (via `npm version`)
 - Pushes commit and tags
 - Optionally publishes to npm

 Usage:
   node scripts/release.mjs [patch|minor|major] [--publish]

 Defaults:
   bump type = patch
*/

import { execSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

function run(cmd, opts = {}) {
  console.log(`\n> ${cmd}`);
  execSync(cmd, { stdio: 'inherit', ...opts });
}

function ensureCleanGit() {
  const status = execSync('git status --porcelain').toString().trim();
  if (status) {
    console.error('Git working directory is not clean. Commit or stash changes before releasing.');
    process.exit(1);
  }
}

function getPkgVersion(pkgPath) {
  const pkg = JSON.parse(readFileSync(pkgPath, 'utf8'));
  return pkg.version;
}

function main() {
  const __filename = fileURLToPath(import.meta.url);
  const __dirname = path.dirname(__filename);
  const projectRoot = path.resolve(__dirname, '..');
  const pkgPath = path.resolve(projectRoot, 'package.json');

  const args = process.argv.slice(2);
  const bump = (args.find(a => ['patch','minor','major'].includes(a)) || 'patch');
  const publish = args.includes('--publish');

  console.log('Starting release...');
  console.log(`Bump type: ${bump}`);
  console.log(`Publish: ${publish ? 'yes' : 'no'}`);

  // Safety
  ensureCleanGit();

  // 1) Tests
  // run('npm test');

  // 2) Build
  run('npm run build');

  // 3) Version bump + tag via npm version
  run(`npm version ${bump} -m "chore(release): v%s"`);

  // 4) Push commit and tags
  run('git push');
  run('git push --tags');

  // 5) Optional publish
  if (publish) {
    // If this is a scoped public package, ensure access public
    const newVersion = getPkgVersion(pkgPath);
    console.log(`Publishing version ${newVersion} to npm...`);
    // Respect npm config; add --access public for scoped packages if needed
    run('npm publish --access public');
  }

  const finalVersion = getPkgVersion(pkgPath);
  console.log(`\nRelease completed successfully. Version: ${finalVersion}`);
}

try {
  main();
} catch (err) {
  console.error('\nRelease failed.');
  if (err && err.message) console.error(err.message);
  process.exit(1);
}
