#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const rulesDir = path.join(root, "rules");
const schema = JSON.parse(fs.readFileSync(path.join(root, "schema", "rule.schema.json"), "utf8"));
const idRe = new RegExp(schema.properties.id.pattern);
const severities = new Set(schema.properties.severity.enum);
const statuses = new Set(schema.properties.status.enum);

function walk(dir, acc = []) {
  if (!fs.existsSync(dir)) return acc;
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, ent.name);
    if (ent.isDirectory()) walk(p, acc);
    else if (ent.name.endsWith(".md") && ent.name !== "README.md" && ent.name !== "LIFECYCLE.md") acc.push(p);
  }
  return acc;
}

function parseRuleFile(text) {
  if (!text.startsWith("---\n") && !text.startsWith("---\r\n")) return { error: "missing frontmatter" };
  const end = text.indexOf("\n---", 3);
  if (end < 0) return { error: "unclosed frontmatter" };
  const fm = text.slice(4, end).replace(/^\r/, "");
  const obj = { source: [], applies_to: [], success_criteria: [], validation: {} };
  let mode = null;
  let reqLines = [];
  const lines = fm.split(/\r?\n/);
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (mode === "requirement") {
      if (/^[a-z_]+:/.test(line)) {
        obj.requirement = reqLines.join(" ").trim();
        mode = null;
      } else {
        reqLines.push(line.replace(/^\s+/, ""));
        continue;
      }
    }
    if (mode === "source" || mode === "applies_to" || mode === "success_criteria") {
      const lm = line.match(/^\s+-\s+(.*)$/);
      if (lm) {
        const val = lm[1].replace(/^"|"$/g, "");
        if (val !== "[]") obj[mode].push(val);
        continue;
      }
      mode = null;
    }
    if (mode === "validation") {
      const vm = line.match(/^\s+(automated|manual):\s+(true|false)\s*$/);
      if (vm) {
        obj.validation[vm[1]] = vm[2] === "true";
        continue;
      }
      mode = null;
    }
    const kv = line.match(/^([a-z_]+):\s*(.*)$/);
    if (!kv) continue;
    const [, k, v] = kv;
    if (k === "requirement" && (v === ">" || v === "|")) {
      mode = "requirement";
      reqLines = [];
      continue;
    }
    if (k === "source" || k === "applies_to" || k === "success_criteria") {
      if (v === "[]") {
        obj[k] = [];
        mode = null;
        continue;
      }
      mode = k;
      continue;
    }
    if (k === "validation") {
      mode = "validation";
      continue;
    }
    obj[k] = v;
  }
  if (mode === "requirement") obj.requirement = reqLines.join(" ").trim();
  return { obj };
}

const files = walk(rulesDir);
const ids = new Set();
const errors = [];

for (const file of files) {
  const text = fs.readFileSync(file, "utf8");
  const { obj, error } = parseRuleFile(text);
  const rel = path.relative(root, file);
  if (error) {
    errors.push(`${rel}: ${error}`);
    continue;
  }
  if (!obj.id || !idRe.test(obj.id)) errors.push(`${rel}: invalid id ${obj.id}`);
  if (ids.has(obj.id)) errors.push(`${rel}: duplicate id ${obj.id}`);
  ids.add(obj.id);
  if (!severities.has(obj.severity)) errors.push(`${rel}: bad severity ${obj.severity}`);
  if (!statuses.has(obj.status)) errors.push(`${rel}: bad status ${obj.status}`);
  if (!obj.domain) errors.push(`${rel}: missing domain`);
  if (!obj.source?.length) errors.push(`${rel}: source required`);
  if (!obj.requirement || obj.requirement.length < 10) errors.push(`${rel}: requirement too short`);
  if (typeof obj.validation?.automated !== "boolean" || typeof obj.validation?.manual !== "boolean") {
    errors.push(`${rel}: validation.automated/manual required`);
  }
  const base = path.basename(file, ".md");
  if (base !== obj.id) errors.push(`${rel}: filename must match id`);
}

if (errors.length) {
  console.error("validate-rules FAILED:");
  for (const e of errors) console.error(" -", e);
  process.exit(1);
}

console.log(`validate-rules OK: ${ids.size} rules`);
