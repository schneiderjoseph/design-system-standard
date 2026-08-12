#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const linkRe = /\[[^\]]*\]\(([^)]+)\)/g;
let errors = 0;

function walk(dir, acc = []) {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    if (ent.name === ".git" || ent.name === "node_modules") continue;
    const p = path.join(dir, ent.name);
    if (ent.isDirectory()) walk(p, acc);
    else if (ent.name.endsWith(".md")) acc.push(p);
  }
  return acc;
}

for (const file of walk(root)) {
  const text = fs.readFileSync(file, "utf8");
  let m;
  while ((m = linkRe.exec(text))) {
    let target = m[1].split("#")[0].split("?")[0];
    if (!target || target.startsWith("http") || target.startsWith("mailto:")) continue;
    const resolved = path.resolve(path.dirname(file), target);
    if (!fs.existsSync(resolved)) {
      console.error(`Broken link in ${path.relative(root, file)} -> ${target}`);
      errors++;
    }
  }
}

if (errors) {
  console.error(`validate-links FAILED: ${errors}`);
  process.exit(1);
}
console.log("validate-links OK");
