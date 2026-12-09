import { spawnSync } from "node:child_process";
import { rmSync } from "node:fs";
import { basename, dirname, resolve } from "node:path";

const root = resolve(process.cwd());
const buildDir = resolve(root, ".next");

// Vercel may restore generated Next output from an earlier deployment. A clean
// compile avoids mixing server chunks from different builds during prerendering.
if (dirname(buildDir) !== root || basename(buildDir) !== ".next") {
  throw new Error("Unexpected Next.js build directory");
}
rmSync(buildDir, { recursive: true, force: true });

const nextCli = resolve(root, "node_modules", "next", "dist", "bin", "next");
const result = spawnSync(process.execPath, [nextCli, "build"], {
  cwd: root,
  env: process.env,
  stdio: "inherit",
});

if (result.error) throw result.error;
process.exit(result.status ?? 1);
