#!/usr/bin/env node
/**
 * Builds a plain static site in ./out for hosts without a Node server.
 *   npm run build:static
 *
 * Static exports cannot include the /api/enquiry route, so it is moved into a
 * private folder (src/app/_api, ignored by Next.js) for the build and moved back after.
 */
import { renameSync, existsSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const api = join(root, "src/app/api");
const hidden = join(root, "src/app/_api");

if (existsSync(hidden)) {
  console.error("src/app/_api already exists. Move it back to src/app/api, then run again.");
  process.exit(1);
}

renameSync(api, hidden);
let status = 1;
try {
  const res = spawnSync("npx", ["next", "build"], {
    cwd: root,
    stdio: "inherit",
    env: { ...process.env, STATIC_EXPORT: "1" },
  });
  status = res.status ?? 1;
} finally {
  renameSync(hidden, api);
}
process.exit(status);
