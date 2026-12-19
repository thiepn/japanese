#!/usr/bin/env node
/**
 * Kotoba — 言葉 Reproducible Content Source Acquisition & Verification Script (V2)
 * Downloads lawful open-licensed linguistic datasets into scripts/raw/ and
 * verifies pinned SHA-256 checksums against scripts/sources-lock.json.
 */

import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';

const RAW_DIR = path.resolve('scripts/raw');
const LOCK_PATH = path.resolve('scripts/sources-lock.json');
fs.mkdirSync(RAW_DIR, { recursive: true });

const lock = JSON.parse(fs.readFileSync(LOCK_PATH, 'utf8'));

function sha256File(filePath) {
  const hash = crypto.createHash('sha256');
  hash.update(fs.readFileSync(filePath));
  return hash.digest('hex');
}

let verifiedCount = 0;
for (const src of lock.sources) {
  const dest = path.join(RAW_DIR, src.filename);
  if (!fs.existsSync(dest)) {
    console.log(`Downloading ${src.filename} (${src.pinnedVersion})...`);
    execSync(`curl -fsSL "${src.url}" -o "${dest}"`, { stdio: 'inherit' });
  } else {
    console.log(`Found cached: ${src.filename}`);
  }

  const actualHash = sha256File(dest);
  if (src.sha256 && actualHash !== src.sha256) {
    throw new Error(
      `SHA-256 mismatch for ${src.filename}!\n  Expected: ${src.sha256}\n  Actual:   ${actualHash}\nRefusing to build from unverified or drifting upstream source.`
    );
  }
  console.log(`  ✓ Verified SHA-256: ${actualHash.slice(0, 16)}...`);
  verifiedCount++;

  if (src.extract) {
    if (src.extract.startsWith('tar')) {
      execSync(`${src.extract} "${src.filename}"`, { cwd: RAW_DIR, stdio: 'inherit' });
    } else {
      execSync(src.extract, { cwd: RAW_DIR, stdio: 'inherit' });
    }
  }
}

console.log(`All ${verifiedCount} pinned open-licensed sources verified in scripts/raw/.`);
