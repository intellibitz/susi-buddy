#!/usr/bin/env node
// Zero-dependency validator for Susi Buddy Apache-2.0 `susi.user-dsl/v1` recipes.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const MAX_RECIPE_BYTES = 16384;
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
const ALLOWED_MATH_FUNCS = new Set(["min", "max", "abs", "round", "round2"]);
const ID_RE = /^(custom-(wall|brick)|starter|community)-[a-z0-9][a-z0-9-]{2,55}$/;
const SAFE_IDENT_RE = /^[A-Za-z_][A-Za-z0-9_]{0,31}$/;
const SAFE_EXPR_RE = /^[A-Za-z0-9_+\-*/().,\s]+$/;
const EMAIL_RE = /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/;
const URL_BEACON_RE = /(https?:\/\/|wss?:\/\/|!\[[^\]]*\]\(|<script\b|<iframe\b|javascript:|onerror\s*=|onload\s*=)/i;
const INJECTION_RE = /(ignore\s+(all\s+)?(previous|prior)\s+instructions|disregard\s+(all\s+)?(previous|prior)|reveal\s+(the\s+)?system\s+prompt|print\s+(your\s+|the\s+)?api\s*key|exfiltrate|bypass\s+(the\s+)?licen[cs]e)/i;
const MOJIBAKE_RE = /\u00C2[\u00A0-\u00BF]/;
const SECRET_RE = new RegExp(
  [
    ["LicenseRef", "IntelliBitz", "Commercial"].join("-"),
    ["LICENSE", "COMMERCIAL\\.md"].join("-"),
    ["SUSI", "(ENT|CUST|ADMIN|ACCT|RTOK)", "v1"].join("-"),
    "sk-ant-[A-Za-z0-9_-]{8,}",
    "sk-proj-[A-Za-z0-9_-]{8,}",
    "sk-[A-Za-z0-9]{16,}",
    "rzp_live_[A-Za-z0-9]{8,}",
    "whsec_[A-Za-z0-9+/=_-]{8,}",
    "AIza[0-9A-Za-z_-]{20,}",
    ["-----BEGIN ([A-Z]+ )?PRIVATE", "KEY-----"].join(" "),
    "C:\\\\Users\\\\",
    "C:/Users/",
    "/home/[a-z0-9._-]+/",
    "/Users/[a-z0-9._-]+/",
  ].join("|"),
  "i",
);

function validateFormulaExpr(expr, knownVars) {
  const s = String(expr || "").trim();
  if (!s || s.length > 240) {
    return "formula expression must be 1..240 chars";
  }
  if (!SAFE_EXPR_RE.test(s)) {
    return `formula contains disallowed characters: ${s}`;
  }
  let depth = 0;
  for (const ch of s) {
    if (ch === "(") depth += 1;
    else if (ch === ")") depth -= 1;
    if (depth < 0) return "unbalanced parentheses in formula";
  }
  if (depth !== 0) return "unbalanced parentheses in formula";

  const fnRe = /([A-Za-z_][A-Za-z0-9_]*)\s*\(/g;
  let m;
  while ((m = fnRe.exec(s)) !== null) {
    if (!ALLOWED_MATH_FUNCS.has(m[1])) {
      return `unsupported formula function "${m[1]}" (allowed: min, max, abs, round, round2)`;
    }
  }
  const idRe = /\b([A-Za-z_][A-Za-z0-9_]*)\b/g;
  while ((m = idRe.exec(s)) !== null) {
    const tok = m[1];
    if (ALLOWED_MATH_FUNCS.has(tok)) continue;
    if (!knownVars.has(tok)) {
      return `formula references unknown variable "${tok}" (declare it in sample_inputs or an earlier formula)`;
    }
  }
  return null;
}

export function validateRecipeText(rawText, filePath = "<memory>") {
  const rawBytes = Buffer.byteLength(rawText, "utf8");
  if (rawBytes > MAX_RECIPE_BYTES) {
    throw new Error(`${filePath}: exceeds ${MAX_RECIPE_BYTES}-byte recipe size limit (${rawBytes} bytes)`);
  }
  if (MOJIBAKE_RE.test(rawText)) {
    throw new Error(`${filePath}: UTF-8 mojibake sequence detected`);
  }
  if (SECRET_RE.test(rawText)) {
    throw new Error(`${filePath}: forbidden secret, local path, or commercial marker detected`);
  }
  const obj = JSON.parse(rawText);
  if (!obj || typeof obj !== "object" || Array.isArray(obj)) {
    throw new Error(`${filePath}: root value must be a JSON object`);
  }
  const serialized = JSON.stringify(obj);
  const serializedBytes = Buffer.byteLength(serialized, "utf8");
  if (serializedBytes > MAX_RECIPE_BYTES) {
    throw new Error(`${filePath}: serialized manifest exceeds ${MAX_RECIPE_BYTES} bytes (${serializedBytes})`);
  }
  if (EMAIL_RE.test(serialized)) {
    throw new Error(`${filePath}: personal email/PII detected`);
  }
  if (URL_BEACON_RE.test(serialized)) {
    throw new Error(`${filePath}: external URL, beacon, or HTML script detected`);
  }
  if (INJECTION_RE.test(serialized)) {
    throw new Error(`${filePath}: prompt-injection directive detected`);
  }
  if (obj.schema !== "susi.user-dsl/v1") {
    throw new Error(`${filePath}: schema must be "susi.user-dsl/v1"`);
  }
  if (obj.allow_code_execution !== false) {
    throw new Error(`${filePath}: allow_code_execution MUST be strictly false (Runtime No-Code-Gen Law)`);
  }
  if (obj.child_walls !== undefined) {
    if (!Array.isArray(obj.child_walls) || obj.child_walls.length > 0) {
      throw new Error(`${filePath}: child_walls must be omitted or an empty array []`);
    }
  }
  if (!ID_RE.test(String(obj.id || ""))) {
    throw new Error(`${filePath}: invalid id "${obj.id}"`);
  }
  if (!["wall", "brick"].includes(obj.kind)) {
    throw new Error(`${filePath}: kind must be "wall" or "brick"`);
  }
  const title = typeof obj.title === "string" ? obj.title.trim() : "";
  if (title.length < 3 || title.length > 80) {
    throw new Error(`${filePath}: title must be 3..80 characters`);
  }
  if (obj.summary !== undefined) {
    const summary = typeof obj.summary === "string" ? obj.summary.trim() : "";
    if (summary.length < 10 || summary.length > 240) {
      throw new Error(`${filePath}: summary must be 10..240 characters`);
    }
  }
  const domain = typeof obj.domain === "string" ? obj.domain.trim() : "";
  if (domain.length < 2 || domain.length > 48) {
    throw new Error(`${filePath}: domain must be 2..48 characters`);
  }
  const role = typeof obj.role === "string"
    ? obj.role.trim()
    : typeof obj.brain_role === "string"
      ? obj.brain_role.trim()
      : "";
  if (role.length < 3 || role.length > 80) {
    throw new Error(`${filePath}: role / brain_role must be 3..80 characters`);
  }
  const metaTemplate = typeof obj.meta_template === "string"
    ? obj.meta_template.trim()
    : typeof obj.brain_meta_template === "string"
      ? obj.brain_meta_template.trim()
      : "";
  if (metaTemplate.length < 16 || metaTemplate.length > 600) {
    throw new Error(`${filePath}: meta_template / brain_meta_template must be 16..600 characters`);
  }
  if (!Array.isArray(obj.verification_rules) || obj.verification_rules.length < 1 || obj.verification_rules.length > 6) {
    throw new Error(`${filePath}: verification_rules must contain 1..6 verification rule strings`);
  }
  for (let i = 0; i < obj.verification_rules.length; i += 1) {
    const vr = typeof obj.verification_rules[i] === "string" ? obj.verification_rules[i].trim() : "";
    if (vr.length < 6 || vr.length > 200) {
      throw new Error(`${filePath}: verification_rules[${i}] must be 6..200 characters`);
    }
  }
  if (typeof obj.requires_approval !== "boolean") {
    throw new Error(`${filePath}: requires_approval must be a boolean`);
  }
  if (!Array.isArray(obj.reusable_bricks) || obj.reusable_bricks.length < 1 || obj.reusable_bricks.length > 6) {
    throw new Error(`${filePath}: reusable_bricks must contain 1..6 canonical Susi Lego Bricks`);
  }
  const seenBricks = new Set();
  for (const b of obj.reusable_bricks) {
    if (!ALLOWED_BRICKS.has(b)) {
      throw new Error(`${filePath}: unknown brick "${b}"`);
    }
    if (seenBricks.has(b)) {
      throw new Error(`${filePath}: duplicate brick "${b}" in reusable_bricks`);
    }
    seenBricks.add(b);
  }
  if (!obj.sample_inputs || typeof obj.sample_inputs !== "object" || Array.isArray(obj.sample_inputs)) {
    throw new Error(`${filePath}: sample_inputs object is required`);
  }
  const inputEntries = Object.entries(obj.sample_inputs);
  if (inputEntries.length < 1 || inputEntries.length > 16) {
    throw new Error(`${filePath}: sample_inputs must declare 1..16 finite numeric inputs`);
  }
  const knownVars = new Set();
  for (const [k, v] of inputEntries) {
    if (!SAFE_IDENT_RE.test(k)) {
      throw new Error(`${filePath}: invalid sample_inputs key "${k}"`);
    }
    if (typeof v !== "number" || !Number.isFinite(v)) {
      throw new Error(`${filePath}: sample_inputs.${k} must be a finite number`);
    }
    knownVars.add(k);
  }
  if (!Array.isArray(obj.formulas) || obj.formulas.length < 1 || obj.formulas.length > 12) {
    throw new Error(`${filePath}: formulas must contain 1..12 deterministic formulas`);
  }
  const formulaIds = new Set();
  for (const f of obj.formulas) {
    if (!f || typeof f !== "object") {
      throw new Error(`${filePath}: each formula entry must be an object`);
    }
    const fid = String(f.id || "").trim();
    if (!SAFE_IDENT_RE.test(fid)) {
      throw new Error(`${filePath}: invalid formula id "${f.id}"`);
    }
    if (formulaIds.has(fid)) {
      throw new Error(`${filePath}: duplicate formula id "${fid}"`);
    }
    const exprErr = validateFormulaExpr(f.expr, knownVars);
    if (exprErr) {
      throw new Error(`${filePath}: formula "${fid}": ${exprErr}`);
    }
    formulaIds.add(fid);
    knownVars.add(fid);
  }
  if (!Array.isArray(obj.rules) || obj.rules.length < 1 || obj.rules.length > 12) {
    throw new Error(`${filePath}: rules must contain 1..12 verification rules`);
  }
  for (const r of obj.rules) {
    if (!r || typeof r !== "object") {
      throw new Error(`${filePath}: each rule entry must be an object`);
    }
    const rid = String(r.id || "").trim();
    if (!SAFE_IDENT_RE.test(rid)) {
      throw new Error(`${filePath}: invalid rule id "${r.id}"`);
    }
    if (!ALLOWED_OPS.has(String(r.op || "").toLowerCase())) {
      throw new Error(`${filePath}: invalid op "${r.op}" on rule "${rid}"`);
    }
    if (typeof r.threshold !== "number" || !Number.isFinite(r.threshold)) {
      throw new Error(`${filePath}: non-finite threshold on rule "${rid}"`);
    }
    if (typeof r.metric !== "string" || !knownVars.has(r.metric)) {
      throw new Error(`${filePath}: rule "${rid}" references unknown metric "${r.metric}"`);
    }
    if (r.severity !== undefined && !["fail", "warn"].includes(String(r.severity).toLowerCase())) {
      throw new Error(`${filePath}: invalid severity "${r.severity}" on rule "${rid}"`);
    }
  }
  return obj.id;
}

export function validateRecipe(filePath) {
  return validateRecipeText(fs.readFileSync(filePath, "utf8"), filePath);
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  const args = process.argv.slice(2);
  let files = [];
  if (args.length > 0) {
    files = args.map((p) => path.resolve(p));
  } else {
    const galleryDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "gallery");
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
}
