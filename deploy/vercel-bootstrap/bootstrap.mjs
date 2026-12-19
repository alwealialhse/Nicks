/**
 * سكربت نشر مؤقت: ينزّل شيفرة التطبيق من GitHub أثناء بناء Vercel ثم يبنيها.
 * السبب: تكامل GitHub لـ Vercel غير ممنوح لهذا المستودع بعد.
 * بعد منح الوصول من إعدادات Vercel/GitHub يمكن الاستغناء عن هذا المجلد
 * وربط المشروع بالمستودع مباشرة (نشر تلقائي عند كل دفعة).
 */
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const REPO = process.env.SOURCE_REPO ?? "alwealialhse/Nicks";
const REF = process.env.SOURCE_REF ?? "arena/4c152327-nicks";
const url = `https://codeload.github.com/${REPO}/tar.gz/refs/heads/${encodeURIComponent(REF).replace(/%2F/g, "/")}`;

const archive = path.join(os.tmpdir(), "nicks-src.tar.gz");
const outDir = path.join(os.tmpdir(), "nicks-src");

console.log(`[bootstrap] downloading ${url}`);
const res = await fetch(url, { redirect: "follow" });
if (!res.ok) throw new Error(`[bootstrap] download failed: ${res.status} ${res.statusText}`);
fs.writeFileSync(archive, Buffer.from(await res.arrayBuffer()));

fs.rmSync(outDir, { recursive: true, force: true });
fs.mkdirSync(outDir, { recursive: true });
execFileSync("tar", ["-xzf", archive, "-C", outDir], { stdio: "inherit" });

const [root] = fs.readdirSync(outDir);
const srcRoot = path.join(outDir, root);
const projectRoot = process.cwd();
const skip = new Set([
  "node_modules",
  ".git",
  ".next",
  "package-lock.json",
  "bootstrap.mjs",
  "package.json",
  "README.md",
  "deploy",
]);

function copyDir(from, rel = "") {
  for (const entry of fs.readdirSync(from, { withFileTypes: true })) {
    if (skip.has(entry.name)) continue;
    const source = path.join(from, entry.name);
    const target = path.join(projectRoot, rel, entry.name);
    if (entry.isDirectory()) {
      fs.mkdirSync(target, { recursive: true });
      copyDir(source, path.join(rel, entry.name));
    } else {
      fs.mkdirSync(path.dirname(target), { recursive: true });
      fs.copyFileSync(source, target);
    }
  }
}

copyDir(srcRoot);
console.log(`[bootstrap] source synced from ${REPO}@${REF}`);
