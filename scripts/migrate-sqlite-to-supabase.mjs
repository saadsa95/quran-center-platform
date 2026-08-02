import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import Database from "better-sqlite3";

const root = path.resolve(import.meta.dirname, "..");
const sourceDb = path.resolve(process.env.SQLITE_SOURCE || path.join(root, "migration-source", "app.db"));
const libraryDir = path.resolve(process.env.SQLITE_LIBRARY_DIR || path.join(root, "migration-source", "library"));
const outputDir = path.resolve(process.env.MIGRATION_OUTPUT_DIR || path.join(root, "migration-output"));
const supabaseUrl = String(process.env.SUPABASE_URL || "").trim();
const serviceRoleKey = String(process.env.SUPABASE_SERVICE_ROLE_KEY || "").trim();
const dryRun = process.argv.includes("--dry-run") || String(process.env.DRY_RUN || "false").toLowerCase() === "true";
const resetExistingPasswords = String(process.env.RESET_EXISTING_PASSWORDS || "false").toLowerCase() === "true";
const chunkSize = Math.max(50, Math.min(1000, Number(process.env.MIGRATION_CHUNK_SIZE || 300)));

if (!fs.existsSync(sourceDb)) throw new Error(`ملف SQLite غير موجود: ${sourceDb}`);
if (!dryRun && (!supabaseUrl || !serviceRoleKey)) {
  throw new Error("يجب ضبط SUPABASE_URL وSUPABASE_SERVICE_ROLE_KEY قبل تشغيل الترحيل.");
}

fs.mkdirSync(outputDir, { recursive: true });
const db = new Database(sourceDb, { readonly: true });
let supabase = null;
if (!dryRun) {
  const { createClient } = await import("@supabase/supabase-js");
  supabase = createClient(supabaseUrl, serviceRoleKey, {
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false }
  });
}

function rows(sql, ...params) {
  return db.prepare(sql).all(...params);
}

function nullable(value) {
  return value === undefined || value === "" ? null : value;
}

function boolean(value) {
  return Boolean(Number(value));
}

function randomPassword() {
  return `Qc!${crypto.randomBytes(12).toString("base64url")}9a`;
}

function csvCell(value) {
  const text = String(value ?? "");
  return `"${text.replaceAll('"', '""')}"`;
}

async function upsertChunks(table, data, onConflict = "id") {
  if (!data.length) return;
  console.log(`- ${table}: ${data.length} سجل`);
  if (dryRun) return;
  for (let start = 0; start < data.length; start += chunkSize) {
    const chunk = data.slice(start, start + chunkSize);
    const { error } = await supabase.from(table).upsert(chunk, { onConflict, ignoreDuplicates: false });
    if (error) throw new Error(`${table}: ${error.message}`);
  }
}

const originalUsers = rows("SELECT * FROM users WHERE role IN ('admin','teacher') ORDER BY id");
const validProfileIds = new Set(originalUsers.map((user) => Number(user.id)));

const profiles = originalUsers.map((user) => ({
  id: Number(user.id),
  auth_user_id: null,
  full_name: user.full_name,
  email: String(user.email || user.username || "").trim().toLowerCase(),
  phone: nullable(user.phone),
  role: user.role,
  is_active: boolean(user.is_active),
  must_change_password: boolean(user.must_change_password),
  created_at: user.created_at
}));

const circles = rows("SELECT * FROM circles ORDER BY id").map((row) => ({ ...row, id: Number(row.id) }));
const teachers = rows("SELECT * FROM teachers ORDER BY id").map((row) => ({
  ...row,
  id: Number(row.id),
  user_id: Number(row.user_id)
}));
const teacherCircles = rows("SELECT * FROM teacher_circles ORDER BY teacher_id, circle_id").map((row) => ({
  teacher_id: Number(row.teacher_id),
  circle_id: Number(row.circle_id)
}));
const students = rows("SELECT * FROM students ORDER BY id").map((row) => ({
  ...row,
  id: Number(row.id),
  circle_id: Number(row.circle_id),
  parent_user_id: null,
  birth_date: nullable(row.birth_date),
  birth_year: row.birth_year === null ? null : Number(row.birth_year),
  age: Number(row.age || 0)
}));
const grades = rows("SELECT * FROM grades ORDER BY id").map((row) => ({
  ...row,
  id: Number(row.id),
  student_id: Number(row.student_id),
  teacher_user_id: row.teacher_user_id && validProfileIds.has(Number(row.teacher_user_id)) ? Number(row.teacher_user_id) : null,
  assessment_circle_id: row.assessment_circle_id === null ? null : Number(row.assessment_circle_id),
  assessment_date: nullable(row.assessment_date),
  level_number: row.level_number === null ? null : Number(row.level_number),
  result: row.result === null ? null : Number(row.result),
  memorization: Number(row.memorization || 0),
  recitation: Number(row.recitation || 0),
  behavior: Number(row.behavior || 0),
  telegram_sent_at: nullable(row.telegram_sent_at)
}));
const books = rows("SELECT * FROM books ORDER BY id").map((row) => ({ ...row, id: Number(row.id), pdf_size: row.pdf_size === null ? null : Number(row.pdf_size) }));
const announcements = rows("SELECT * FROM announcements ORDER BY id").map((row) => ({ ...row, id: Number(row.id) }));
const applications = rows("SELECT * FROM applications ORDER BY id").map((row) => ({ ...row, id: Number(row.id), age: Number(row.age) }));
const auditLogs = rows("SELECT * FROM audit_logs ORDER BY id").map((row) => ({
  ...row,
  id: Number(row.id),
  user_id: row.user_id && validProfileIds.has(Number(row.user_id)) ? Number(row.user_id) : null,
  entity_id: row.entity_id === null ? null : Number(row.entity_id)
}));

const report = {
  sourceDb,
  dryRun,
  startedAt: new Date().toISOString(),
  counts: {
    profiles: profiles.length,
    circles: circles.length,
    teachers: teachers.length,
    teacher_circles: teacherCircles.length,
    students: students.length,
    grades: grades.length,
    books: books.length,
    announcements: announcements.length,
    applications: applications.length,
    audit_logs: auditLogs.length
  },
  authUsersCreated: 0,
  authUsersReused: 0,
  pdfFilesUploaded: 0,
  warnings: []
};

console.log("بدء ترحيل قاعدة البيانات إلى Supabase...");
await upsertChunks("profiles", profiles);
await upsertChunks("circles", circles);
await upsertChunks("teachers", teachers);
await upsertChunks("teacher_circles", teacherCircles, "teacher_id,circle_id");
await upsertChunks("students", students);
await upsertChunks("grades", grades);
await upsertChunks("books", books);
await upsertChunks("announcements", announcements);
await upsertChunks("applications", applications);
await upsertChunks("audit_logs", auditLogs);

const credentials = [];
if (!dryRun) {
  const { data: listed, error: listError } = await supabase.auth.admin.listUsers({ page: 1, perPage: 1000 });
  if (listError) throw new Error(`تعذر قراءة مستخدمي Auth: ${listError.message}`);
  const authByEmail = new Map((listed.users || []).map((user) => [String(user.email || "").toLowerCase(), user]));

  for (const profile of profiles.filter((item) => item.is_active)) {
    let authUser = authByEmail.get(profile.email);
    let temporaryPassword = "";
    if (!authUser) {
      temporaryPassword = randomPassword();
      const { data, error } = await supabase.auth.admin.createUser({
        email: profile.email,
        password: temporaryPassword,
        email_confirm: true,
        user_metadata: { full_name: profile.full_name },
        app_metadata: { role: profile.role }
      });
      if (error || !data.user) throw new Error(`تعذر إنشاء مستخدم ${profile.email}: ${error?.message || "خطأ غير معروف"}`);
      authUser = data.user;
      authByEmail.set(profile.email, authUser);
      report.authUsersCreated += 1;
    } else {
      report.authUsersReused += 1;
      const updatePayload = {
        email: profile.email,
        user_metadata: { full_name: profile.full_name },
        app_metadata: { role: profile.role }
      };
      if (resetExistingPasswords) {
        temporaryPassword = randomPassword();
        updatePayload.password = temporaryPassword;
      }
      const { error } = await supabase.auth.admin.updateUserById(authUser.id, updatePayload);
      if (error) throw new Error(`تعذر تحديث مستخدم ${profile.email}: ${error.message}`);
    }

    const { error: profileError } = await supabase.from("profiles").update({
      auth_user_id: authUser.id,
      must_change_password: temporaryPassword ? true : profile.must_change_password
    }).eq("id", profile.id);
    if (profileError) throw new Error(`تعذر ربط الحساب ${profile.email}: ${profileError.message}`);

    if (temporaryPassword) {
      credentials.push({
        id: profile.id,
        name: profile.full_name,
        email: profile.email,
        role: profile.role,
        temporaryPassword
      });
    }
  }

  const credentialsPath = path.join(outputDir, "temporary-passwords.csv");
  const csv = [
    ["id", "name", "email", "role", "temporary_password"].map(csvCell).join(","),
    ...credentials.map((item) => [item.id, item.name, item.email, item.role, item.temporaryPassword].map(csvCell).join(","))
  ].join("\n");
  fs.writeFileSync(credentialsPath, `\uFEFF${csv}`, "utf8");

  if (fs.existsSync(libraryDir)) {
    for (const book of books.filter((item) => item.pdf_storage_name)) {
      const candidates = [
        path.join(libraryDir, path.basename(book.pdf_storage_name)),
        path.join(libraryDir, `book-${book.id}.pdf`)
      ];
      const filePath = candidates.find((candidate) => fs.existsSync(candidate));
      if (!filePath) {
        report.warnings.push(`لم يُعثر على PDF للكتاب رقم ${book.id}: ${book.title}`);
        continue;
      }
      const buffer = fs.readFileSync(filePath);
      const storageName = `book-${book.id}.pdf`;
      const { error } = await supabase.storage.from("library").upload(storageName, buffer, {
        contentType: "application/pdf",
        upsert: true
      });
      if (error) throw new Error(`تعذر رفع PDF للكتاب ${book.title}: ${error.message}`);
      const { error: metadataError } = await supabase.from("books").update({
        pdf_storage_name: storageName,
        pdf_size: buffer.length,
        pdf_uploaded_at: new Date().toISOString()
      }).eq("id", book.id);
      if (metadataError) throw new Error(`تعذر تحديث بيانات PDF للكتاب ${book.title}: ${metadataError.message}`);
      report.pdfFilesUploaded += 1;
    }
  }

  const { error: sequenceError } = await supabase.rpc("reset_identity_sequences");
  if (sequenceError) throw new Error(`تعذر تحديث متتاليات المعرفات: ${sequenceError.message}`);
}

report.finishedAt = new Date().toISOString();
const reportPath = path.join(outputDir, "migration-report.json");
fs.writeFileSync(reportPath, JSON.stringify(report, null, 2), "utf8");
console.log("\nاكتمل الترحيل.");
console.log(`التقرير: ${reportPath}`);
if (!dryRun) console.log(`كلمات المرور المؤقتة: ${path.join(outputDir, "temporary-passwords.csv")}`);
