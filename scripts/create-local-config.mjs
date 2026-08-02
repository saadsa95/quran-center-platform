import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const url = String(process.env.SUPABASE_URL || "").trim();
const key = String(process.env.SUPABASE_ANON_KEY || process.env.SUPABASE_PUBLISHABLE_KEY || "").trim();
if (!url || !key) throw new Error("اضبط SUPABASE_URL وSUPABASE_ANON_KEY أولًا.");
const content = `window.CENTER_CONFIG = ${JSON.stringify({
  supabaseUrl: url,
  supabaseAnonKey: key,
  functionName: "center-api",
  maxPdfBytes: 52428800
}, null, 2)};\n`;
fs.writeFileSync(path.join(root, "public", "config.js"), content, "utf8");
console.log("تم إنشاء public/config.js");
