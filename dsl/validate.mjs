#!/usr/bin/env node
// Zero-dependency validator for Susi Buddy Apache-2.0 `susi.user-dsl/v1` recipes.
import fs from "node:fs";
import path from "node:path";

const ALLOWED_BRICKS = new Set([
  "memory-vault",
  "item-goal-ledger",
  "thread-organizer",
  "risk-shield",
  "device-bridge",
  "budget-ledger",
  "resource-meter",
  "cohort-pulse",
  "gate-matrix",
  "roi-value-ledger",
]);
const ALLOWED_OPS = new Set(["lte", "lt", "gte", "gt", "eq"]);
const SAFE_EXPR = /^[A-Za-z0-9_+\-*/().,\s]+$/;
const SECRET_RE = /(sk-ant-[A-Za-z0-9_-]{12,}|sk-proj-[A-Za-z0-9_-]{12,}|AIza[0-9A-Za-z_-]{20,}|-----BEGIN [A-Z ]*PRIVATE KEY-----|SUSI-(ENT|CUST|ADMIN|ACCT|RTOK)-v1)/;

function validateRecipe(filePath) {
  const rawText = fs.readFileSync(filePath, "utf8");
  if (Buffer.byteLength(rawText, "utf8") > 65536) {
    throw new Error(`${filePath}: exceeds 64 KiB recipe size limit`);
  }
  if (SECRET_RE.test(rawText)) {
    throw new Error(`${filePath}: forbidden secret or commercial token marker detected`);
  }
  const obj = JSON.parse(rawText);
  if (obj.schema !== "susi.user-dsl/v1") {
    throw new Error(`${filePath}: schema must be "susi.user-dsl/v1"`);
  }
  if (obj.allow_code_execution !== false) {
    throw new Error(`${filePath}: allow_code_execution MUST be strictly false (V-110)`);
  }
  if (!/^custom-(wall|brick)-[a-z0-9-]{3,48}$/.test(String(obj.id || ""))) {
    throw new Error(`${filePath}: invalid id "${obj.id}"`);
  }
  if (!["wall", "brick"].includes(obj.kind)) {
    throw new Error(`${filePath}: kind must be "wall" or "brick"`);
  }
  if (typeof obj.title !== "string" || obj.title.trim().length < 3) {
    throw new Error(`${filePath}: missing title`);
  }
  if (!Array.isArray(obj.reusable_bricks) || obj.reusable_bricks.length < 1) {
    throw new Error(`${filePath}: reusable_bricks must be a non-empty array`);
  }
  for (const b of obj.reusable_bricks) {
    if (!ALLOWED_BRICKS.has(b)) {
      throw new Error(`${filePath}: unknown brick "${b}"`);
    }
  }
  if (!Array.isArray(obj.formulas) || obj.formulas.length < 1) {
    throw new Error(`${filePath}: must declare at least 1 declarative formula`);
  }
  const formulaIds = new Set();
  for (const f of obj.formulas) {
    if (!/^[a-z][a-z0-9_]{1,39}$/.test(String(f.id || ""))) {
      throw new Error(`${filePath}: invalid formula id "${f.id}"`);
    }
    if (!SAFE_EXPR.test(String(f.expr || ""))) {
      throw new Error(`${filePath}: unsafe characters in formula "${f.id}": ${f.expr}`);
    }
    formulaIds.add(f.id);
  }
  if (!Array.isArray(obj.rules) || obj.rules.length < 1) {
    throw new Error(`${filePath}: must declare at least 1 verification rule`);
  }
  for (const r of obj.rules) {
    if (!ALLOWED_OPS.has(r.op)) {
      throw new Error(`${filePath}: invalid op "${r.op}" on rule "${r.id}"`);
    }
    if (typeof r.threshold !== "number" || !Number.isFinite(r.threshold)) {
      throw new Error(`${filePath}: non-finite threshold on rule "${r.id}"`);
    }
    if (!formulaIds.has(r.metric) && !(obj.sample_inputs && r.metric in obj.sample_inputs)) {
      throw new Error(`${filePath}: rule "${r.id}" references unknown metric "${r.metric}"`);
    }
  }
  if (!obj.sample_inputs || typeof obj.sample_inputs !== "object") {
    throw new Error(`${filePath}: sample_inputs object is required`);
  }
  for (const [k, v] of Object.entries(obj.sample_inputs)) {
    if (typeof v !== "number" || !Number.isFinite(v)) {
      throw new Error(`${filePath}: sample_inputs.${k} must be a finite number`);
    }
  }
  return obj.id;
}

const args = process.argv.slice(2);
let files = [];
if (args.length > 0) {
  files = args.map((p) => path.resolve(p));
} else {
  const galleryDir = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1")), "gallery");
  files = fs.readdirSync(galleryDir)
    .filter((f) => f.endsWith(".json"))
    .sort()
    .map((f) => path.join(galleryDir, f));
}

if (files.length === 0) {
  console.error("validate.mjs: no recipe JSON files found");
  process.exit(1);
}

const seenIds = new Set();
for (const f of files) {
  const id = validateRecipe(f);
  if (seenIds.has(id)) {
    throw new Error(`Duplicate recipe id "${id}" in ${f}`);
  }
  seenIds.add(id);
}
console.log(`Validated ${files.length} susi.user-dsl/v1 recipe(s) cleanly (allow_code_execution=false, 0 secrets).`);
