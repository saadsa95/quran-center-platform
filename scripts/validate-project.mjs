import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";

const root = path.resolve(import.meta.dirname, "..");
const jsFiles = [
  "public/scripts/supabase-adapter.js",
  "public/scripts/app.js",
  "public/scripts/enroll.js",
  "public/scripts/register.js",
  "scripts/migrate-sqlite-to-supabase.mjs",
  "scripts/create-local-config.mjs"
];

let failed = false;
for (const relative of jsFiles) {
  const result = spawnSync(process.execPath, ["--check", path.join(root, relative)], { encoding: "utf8" });
  if (result.status !== 0) {
    console.error(result.stderr || result.stdout);
    failed = true;
  } else {
    console.log(`OK JS: ${relative}`);
  }
}

const edgePath = path.join(root, "supabase/functions/center-api/index.ts");
const edgeSource = fs.readFileSync(edgePath, "utf8");
try {
  const ts = await import("typescript");
  const transpiled = ts.default.transpileModule(edgeSource, {
    compilerOptions: { target: ts.default.ScriptTarget.ES2022, module: ts.default.ModuleKind.ESNext },
    reportDiagnostics: true
  });
  if (transpiled.diagnostics?.length) {
    for (const diagnostic of transpiled.diagnostics) {
      console.error(ts.default.flattenDiagnosticMessageText(diagnostic.messageText, "\n"));
    }
    failed = true;
  } else {
    console.log("OK TS: supabase/functions/center-api/index.ts");
  }
} catch (error) {
  // فحص بنيوي احتياطي قبل npm install. الفحص الكامل يعمل بعد تثبيت TypeScript.
  const pairs = [["{", "}"], ["(", ")"], ["[", "]"]];
  const balanced = pairs.every(([open, close]) => edgeSource.split(open).length === edgeSource.split(close).length);
  if (!balanced || !edgeSource.includes("Deno.serve") || !edgeSource.includes("createClient")) {
    console.error("فشل الفحص البنيوي الاحتياطي لملف Edge Function.");
    failed = true;
  } else {
    console.log("OK TS structure: supabase/functions/center-api/index.ts (ثبّت الحزم للفحص الكامل)");
  }
}

const requiredFiles = [
  "public/index.html",
  "public/config.example.js",
  "supabase/config.toml",
  "supabase/migrations/202608020001_initial_schema.sql",
  ".github/workflows/deploy-pages.yml",
  ".github/workflows/deploy-supabase.yml"
];
for (const relative of requiredFiles) {
  if (!fs.existsSync(path.join(root, relative))) {
    console.error(`ملف مطلوب مفقود: ${relative}`);
    failed = true;
  }
}

if (failed) process.exit(1);
console.log("اكتمل فحص بنية المشروع بنجاح.");
