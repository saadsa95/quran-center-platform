import { createClient } from "npm:@supabase/supabase-js@2";

const SUPABASE_URL = Deno.env.get("SUPABASE_URL") || "";
const SUPABASE_ANON_KEY = Deno.env.get("SUPABASE_ANON_KEY") || "";
const SUPABASE_SERVICE_ROLE_KEY = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") || "";
const TELEGRAM_BOT_TOKEN = (Deno.env.get("TELEGRAM_BOT_TOKEN") || "").trim();
const TELEGRAM_CHAT_ID = (Deno.env.get("TELEGRAM_CHAT_ID") || "").trim();
const TELEGRAM_MESSAGE_THREAD_ID = (Deno.env.get("TELEGRAM_MESSAGE_THREAD_ID") || "").trim();
const TELEGRAM_SEND_ENABLED = !["0", "false", "no", "off"].includes((Deno.env.get("TELEGRAM_SEND_ENABLED") || "true").toLowerCase());
const ALLOWED_ORIGINS = (Deno.env.get("ALLOWED_ORIGINS") || "")
  .split(",")
  .map((value) => value.trim())
  .filter(Boolean);

const service = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, {
  auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false }
});
const anon = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false }
});

class ApiError extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

function httpError(status: number, message: string): never {
  throw new ApiError(status, message);
}

function corsHeaders(req: Request) {
  const origin = req.headers.get("origin") || "*";
  const allowed = !ALLOWED_ORIGINS.length || ALLOWED_ORIGINS.includes(origin);
  return {
    "Access-Control-Allow-Origin": allowed ? origin : ALLOWED_ORIGINS[0] || "null",
    "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Vary": "Origin"
  };
}

function json(req: Request, payload: unknown, status = 200) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: { ...corsHeaders(req), "Content-Type": "application/json; charset=utf-8" }
  });
}

function nowIso() {
  return new Date().toISOString();
}

function todayIso() {
  return new Date().toISOString().slice(0, 10);
}

function currentHijriDate() {
  const parts = new Intl.DateTimeFormat("en-US-u-ca-islamic-umalqura-nu-latn", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  }).formatToParts(new Date());
  const values = Object.fromEntries(parts.map((part) => [part.type, part.value]));
  return `${values.year}/${values.month}/${values.day}`;
}

function assertDb(error: { message?: string; code?: string } | null, fallback = "حدث خطأ في قاعدة البيانات") {
  if (!error) return;
  const duplicate = error.code === "23505";
  httpError(duplicate ? 400 : 500, duplicate ? "القيمة مستخدمة مسبقًا" : (error.message || fallback));
}

function text(value: unknown, label: string, min = 1, max = 1000, required = true) {
  const normalized = String(value ?? "").trim();
  if (!normalized && required) httpError(400, `${label} مطلوب`);
  if (normalized && (normalized.length < min || normalized.length > max)) httpError(400, `${label} غير صالح`);
  return normalized;
}

function normalizeMatchText(value: unknown) {
  return String(value ?? "")
    .normalize("NFKC")
    .replace(/\u0640/g, "")
    .replace(/[\u064B-\u065F\u0670\u06D6-\u06ED]/g, "")
    .replace(/[أإآٱ]/g, "ا")
    .replace(/ى/g, "ي")
    .replace(/ؤ/g, "و")
    .replace(/ئ/g, "ي")
    .replace(/ة/g, "ه")
    .toLocaleLowerCase("ar")
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function integer(value: unknown, label: string, min = 0, max = 1_000_000_000) {
  const n = Number(value);
  if (!Number.isInteger(n) || n < min || n > max) httpError(400, `${label} غير صالح`);
  return n;
}

function boolValue(value: unknown, fallback = true) {
  if (value === undefined || value === null || value === "") return fallback;
  return !(value === false || value === 0 || value === "0" || value === "false");
}

function validDate(value: unknown, label: string, required = true) {
  const normalized = String(value ?? "").trim();
  if (!normalized && !required) return null;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(normalized) || Number.isNaN(Date.parse(normalized))) httpError(400, `${label} غير صالح`);
  return normalized;
}

function validEmail(value: unknown, required = true) {
  const normalized = String(value ?? "").trim().toLowerCase();
  if (!normalized && !required) return "";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalized)) httpError(400, "البريد الإلكتروني غير صالح");
  return normalized;
}

function validPhone(value: unknown, required = false) {
  const normalized = String(value ?? "").trim();
  if (!normalized && !required) return "";
  if (!/^[0-9+\-\s()]{7,24}$/.test(normalized)) httpError(400, "رقم الهاتف غير صالح");
  return normalized;
}

function idArray(value: unknown, required = false) {
  if (!Array.isArray(value)) {
    if (required) httpError(400, "الحلقات مطلوبة");
    return [];
  }
  const ids = [...new Set(value.map((item) => integer(item, "الحلقة", 1)))];
  if (required && !ids.length) httpError(400, "الحلقات مطلوبة");
  return ids;
}

function requestIp(req: Request) {
  return (req.headers.get("x-forwarded-for") || req.headers.get("cf-connecting-ip") || "")
    .split(",")[0]
    .trim()
    .slice(0, 120);
}

async function currentProfile(req: Request, required = false) {
  const authorization = req.headers.get("authorization") || "";
  const token = authorization.replace(/^Bearer\s+/i, "").trim();
  if (!token) {
    if (required) httpError(401, "غير مصرح");
    return null;
  }
  const { data: authData, error: authError } = await anon.auth.getUser(token);
  if (authError || !authData.user) {
    if (required) httpError(401, "انتهت جلسة الدخول");
    return null;
  }
  const { data: profile, error } = await service
    .from("profiles")
    .select("*")
    .eq("auth_user_id", authData.user.id)
    .maybeSingle();
  assertDb(error);
  if (!profile) {
    if (required) httpError(403, "الحساب غير مرتبط بملف مستخدم");
    return null;
  }
  if (!profile.is_active) httpError(403, "الحساب غير مفعّل، راجع إدارة المركز");
  return profile;
}

function requireRole(profile: any, ...roles: string[]) {
  if (!profile || !roles.includes(profile.role)) httpError(403, "صلاحية غير كافية");
}

function sessionShape(profile: any) {
  return {
    id: Number(profile.id),
    fullName: profile.full_name,
    email: profile.email,
    phone: profile.phone || "",
    role: profile.role,
    mustChangePassword: Boolean(profile.must_change_password)
  };
}

async function writeAudit(req: Request, profile: any, action: string, entityType: string, entityId: number | null, summary: string) {
  const { error } = await service.from("audit_logs").insert({
    user_id: profile?.id || null,
    username: profile?.email || "system",
    role: profile?.role || "system",
    action,
    entity_type: entityType,
    entity_id: entityId,
    summary,
    ip_address: requestIp(req),
    created_at: nowIso()
  });
  if (error) console.error("Audit log failed:", error.message);
}

async function getTeacherCircleIds(profileId: number) {
  const { data: teacher, error: teacherError } = await service
    .from("teachers")
    .select("id")
    .eq("user_id", profileId)
    .maybeSingle();
  assertDb(teacherError);
  if (!teacher) return [];
  const { data: links, error } = await service
    .from("teacher_circles")
    .select("circle_id")
    .eq("teacher_id", teacher.id);
  assertDb(error);
  return (links || []).map((row: any) => Number(row.circle_id));
}

async function getBookRows() {
  const { data, error } = await service.from("books").select("*").order("id", { ascending: false });
  assertDb(error);
  return (data || []).map((book: any) => {
    const publicUrl = book.pdf_storage_name
      ? service.storage.from("library").getPublicUrl(book.pdf_storage_name).data.publicUrl
      : "";
    return { ...book, pdf_url: publicUrl };
  });
}

async function getCenterHuffazCount() {
  const [{ data: students, error: studentsError }, { data: grades, error: gradesError }] = await Promise.all([
    service.from("students").select("id,status"),
    service.from("grades").select("student_id,memorization,result").or("memorization.gte.90,result.gte.90")
  ]);
  assertDb(studentsError);
  assertDb(gradesError);
  const activeIds = new Set((students || [])
    .filter((row: any) => String(row.status || "") !== "أرشيف السبر الإداري")
    .map((row: any) => Number(row.id)));
  return new Set((grades || [])
    .map((row: any) => Number(row.student_id))
    .filter((id: number) => activeIds.has(id))).size;
}

async function getPublicPayload() {
  const [books, huffazCount, studentsCountResult, teachersCountResult, announcementsResult] = await Promise.all([
    getBookRows(),
    getCenterHuffazCount(),
    service.from("students").select("id", { count: "exact", head: true }).or("status.is.null,status.neq.أرشيف السبر الإداري"),
    service.from("teachers").select("id", { count: "exact", head: true }),
    service.from("announcements").select("*").order("date", { ascending: false }).order("id", { ascending: false })
  ]);
  assertDb(studentsCountResult.error);
  assertDb(teachersCountResult.error);
  assertDb(announcementsResult.error);
  const announcements = announcementsResult.data || [];
  return {
    session: { role: "guest", fullName: "زائر", email: "" },
    stats: {
      studentsCount: studentsCountResult.count || 0,
      teachersCount: teachersCountResult.count || 0,
      announcementCount: announcements.length,
      pendingApplicationsCount: 0,
      huffazCount
    },
    students: [], circles: [], teachers: [], grades: [], applications: [], users: [], integrations: {}, auditLogs: [],
    books,
    announcements
  };
}

async function getDashboard(profile: any) {
  const [circlesResult, studentsResult, gradesResult, teachersResult, linksResult, books, announcementsResult, profilesResult, applicationsResult, auditResult, huffazCount] = await Promise.all([
    service.from("circles").select("*").order("name"),
    service.from("students").select("*").or("status.is.null,status.neq.أرشيف السبر الإداري").order("name"),
    service.from("grades").select("*").order("assessment_date", { ascending: false, nullsFirst: false }).order("id", { ascending: false }),
    service.from("teachers").select("*").order("display_name"),
    service.from("teacher_circles").select("teacher_id,circle_id"),
    getBookRows(),
    service.from("announcements").select("*").order("date", { ascending: false }).order("id", { ascending: false }),
    profile.role === "admin" ? service.from("profiles").select("*").order("full_name") : Promise.resolve({ data: [], error: null }),
    profile.role === "admin" ? service.from("applications").select("*").order("created_at", { ascending: false }).order("id", { ascending: false }) : Promise.resolve({ data: [], error: null }),
    profile.role === "admin" ? service.from("audit_logs").select("*").order("created_at", { ascending: false }).order("id", { ascending: false }).limit(150) : Promise.resolve({ data: [], error: null }),
    getCenterHuffazCount()
  ]);

  [circlesResult, studentsResult, gradesResult, teachersResult, linksResult, announcementsResult, profilesResult, applicationsResult, auditResult]
    .forEach((result: any) => assertDb(result.error));

  const allCircles = circlesResult.data || [];
  const circleById = new Map(allCircles.map((circle: any) => [Number(circle.id), circle]));
  const allStudents = studentsResult.data || [];
  const studentById = new Map(allStudents.map((student: any) => [Number(student.id), student]));
  const allProfiles = profile.role === "admin" ? (profilesResult.data || []) : [profile];
  const profileById = new Map(allProfiles.map((item: any) => [Number(item.id), item]));
  const allTeachers = teachersResult.data || [];
  const teacherByUserId = new Map(allTeachers.map((teacher: any) => [Number(teacher.user_id), teacher]));
  const links = linksResult.data || [];

  const assignedCircleIds = profile.role === "teacher" ? await getTeacherCircleIds(Number(profile.id)) : allCircles.map((circle: any) => Number(circle.id));
  const assignedSet = new Set(assignedCircleIds);
  const circles = allCircles.filter((circle: any) => assignedSet.has(Number(circle.id)));
  const students = allStudents
    .filter((student: any) => profile.role === "admin" || assignedSet.has(Number(student.circle_id)))
    .map((student: any) => ({ ...student, circle_name: circleById.get(Number(student.circle_id))?.name || "" }));

  const grades = (gradesResult.data || [])
    .filter((grade: any) => {
      if (profile.role === "admin") return true;
      const student = studentById.get(Number(grade.student_id));
      const circleId = Number(grade.assessment_circle_id || student?.circle_id || 0);
      return assignedSet.has(circleId);
    })
    .map((grade: any) => {
      const student = studentById.get(Number(grade.student_id));
      const circleId = Number(grade.assessment_circle_id || student?.circle_id || 0);
      const teacherProfile = profileById.get(Number(grade.teacher_user_id));
      const teacher = teacherByUserId.get(Number(grade.teacher_user_id));
      return {
        ...grade,
        student_name: student?.name || "",
        student_circle_id: Number(student?.circle_id || 0),
        circle_id: circleId,
        circle_name: circleById.get(circleId)?.name || "",
        teacher_name: teacher?.display_name || teacherProfile?.full_name || ""
      };
    });

  const teachers = allTeachers
    .filter((teacher: any) => profile.role === "admin" || Number(teacher.user_id) === Number(profile.id))
    .map((teacher: any) => {
      const teacherLinks = links.filter((link: any) => Number(link.teacher_id) === Number(teacher.id));
      return {
        ...teacher,
        email: profileById.get(Number(teacher.user_id))?.email || "",
        role: "teacher",
        is_active: profileById.get(Number(teacher.user_id))?.is_active ? 1 : 0,
        circleIds: teacherLinks.map((link: any) => Number(link.circle_id)),
        circleNames: teacherLinks.map((link: any) => circleById.get(Number(link.circle_id))?.name || "").filter(Boolean)
      };
    });

  const users = profile.role === "admin" ? allProfiles.map((item: any) => {
    const teacher = teacherByUserId.get(Number(item.id));
    const teacherLinks = teacher ? links.filter((link: any) => Number(link.teacher_id) === Number(teacher.id)) : [];
    return {
      id: Number(item.id),
      full_name: item.full_name,
      email: item.email,
      phone: item.phone || "",
      role: item.role,
      is_active: item.is_active ? 1 : 0,
      must_change_password: item.must_change_password ? 1 : 0,
      created_at: item.created_at,
      circleIds: teacherLinks.map((link: any) => Number(link.circle_id)),
      circleNames: teacherLinks.map((link: any) => circleById.get(Number(link.circle_id))?.name || "").filter(Boolean)
    };
  }) : [];

  const applications = applicationsResult.data || [];
  const announcements = announcementsResult.data || [];
  return {
    session: sessionShape(profile),
    stats: {
      studentsCount: profile.role === "admin" ? allStudents.length : students.length,
      teachersCount: profile.role === "admin" ? allTeachers.length : teachers.length,
      announcementCount: announcements.length,
      pendingApplicationsCount: profile.role === "admin" ? applications.filter((item: any) => ["جديد", "قيد المراجعة"].includes(item.status)).length : 0,
      huffazCount
    },
    students,
    circles,
    teachers,
    grades,
    books,
    announcements,
    applications,
    users,
    integrations: { telegram: telegramConfigurationStatus() },
    auditLogs: auditResult.data || []
  };
}

const administrativeParts = new Set([
  "الجزء الأول", "الجزء الثاني", "الجزء الثالث", "الجزء الرابع", "الجزء الخامس", "الجزء السادس", "الجزء السابع",
  "الجزء الثامن", "الجزء التاسع", "الجزء العاشر", "الجزء الحادي عشر", "الجزء الثاني عشر", "الجزء الثالث عشر",
  "الجزء الرابع عشر", "الجزء الخامس عشر", "الجزء السادس عشر", "الجزء السابع عشر", "الجزء الثامن عشر",
  "الجزء التاسع عشر", "الجزء العشرون", "الجزء الحادي والعشرون", "الجزء الثاني والعشرون",
  "الجزء الثالث والعشرون", "الجزء الرابع والعشرون", "الجزء الخامس والعشرون", "الجزء السادس والعشرون",
  "الجزء السابع والعشرون", "قد سمع", "تبارك", "عم"
]);
const partAliases = new Map([
  ["الأول", "الجزء الأول"], ["الثاني", "الجزء الثاني"], ["الثالث", "الجزء الثالث"], ["الرابع", "الجزء الرابع"],
  ["الخامس", "الجزء الخامس"], ["السادس", "الجزء السادس"], ["السابع", "الجزء السابع"], ["الثامن", "الجزء الثامن"],
  ["التاسع", "الجزء التاسع"], ["العاشر", "الجزء العاشر"], ["الحادي عشر", "الجزء الحادي عشر"],
  ["الثاني عشر", "الجزء الثاني عشر"], ["الثالث عشر", "الجزء الثالث عشر"], ["الرابع عشر", "الجزء الرابع عشر"],
  ["الخامس عشر", "الجزء الخامس عشر"], ["السادس عشر", "الجزء السادس عشر"], ["السابع عشر", "الجزء السابع عشر"],
  ["الثامن عشر", "الجزء الثامن عشر"], ["التاسع عشر", "الجزء التاسع عشر"], ["العشرون", "الجزء العشرون"],
  ["الحادي والعشرون", "الجزء الحادي والعشرون"], ["الثاني والعشرون", "الجزء الثاني والعشرون"],
  ["الثالث والعشرون", "الجزء الثالث والعشرون"], ["الرابع والعشرون", "الجزء الرابع والعشرون"],
  ["الخامس والعشرون", "الجزء الخامس والعشرون"], ["السادس والعشرون", "الجزء السادس والعشرون"],
  ["السابع والعشرون", "الجزء السابع والعشرون"], ["الثامن والعشرون", "قد سمع"],
  ["التاسع والعشرون", "تبارك"], ["الثلاثون", "عم"]
]);
const probeLevels = new Map([
  ["المستوى الأول", 1], ["المستوى الثاني", 2], ["المستوى الثالث", 3], ["المستوى الرابع", 4], ["المستوى الخامس", 5]
]);

function normalizePart(value: unknown) {
  const normalized = String(value || "").trim()
    .replace(/[\u064B-\u065F\u0670\u06D6-\u06ED]/g, "")
    .replace(/ـ/g, "")
    .replace(/\s+/g, " ");
  if (administrativeParts.has(normalized)) return normalized;
  return partAliases.get(normalized.replace(/^الجزء\s+/, "")) || normalized;
}

function ratingFor(result: number) {
  if (result > 98) return "ممتاز";
  if (result > 95) return "جيد جدًا";
  if (result > 92) return "جيد";
  if (result >= 90) return "مقبول";
  return "";
}

function gradeMessage(evaluationType: string, studentName: string, partOrLevel: string, result: number, rating: string) {
  if (!rating) return "";
  const description = evaluationType === "سبر إداري"
    ? `السبر الإداري للجزء *${partOrLevel.replace(/^الجزء\s+/, "")}*`
    : `سبر المستوى *${partOrLevel}*`;
  return `أتم الطالب *${studentName}* ${description}\nوذلك بتقييم *${rating}* وبنتيجة *${result}* فتح الله عليه وأتم عليه حفظ كتابه 🌸🌸\n\nاللهم بارك به وبوالديه وبمعلمه 🌹🌹`;
}

async function ensureCircle(id: number) {
  const { data, error } = await service.from("circles").select("*").eq("id", id).maybeSingle();
  assertDb(error);
  if (!data) httpError(404, "الحلقة غير موجودة");
  return data;
}

async function ensureStudent(id: number) {
  const { data, error } = await service.from("students").select("*").eq("id", id).maybeSingle();
  assertDb(error);
  if (!data) httpError(404, "الطالب غير موجود");
  return data;
}

async function ensureBook(id: number) {
  const { data, error } = await service.from("books").select("*").eq("id", id).maybeSingle();
  assertDb(error);
  if (!data) httpError(404, "الكتاب غير موجود");
  return data;
}

function studentPayload(body: any) {
  const birthYear = body.birthYear === "" || body.birthYear === null || body.birthYear === undefined ? null : integer(body.birthYear, "سنة الميلاد", 1900, 2200);
  const age = birthYear ? Math.max(0, new Date().getFullYear() - birthYear) : integer(body.age || 0, "العمر", 0, 120);
  return {
    name: text(body.name, "اسم الطالب", 2, 160),
    age,
    birth_year: birthYear,
    birth_date: validDate(body.birthDate, "تاريخ الميلاد", false),
    circle_id: integer(body.circleId, "الحلقة", 1),
    level: text(body.level || "غير محدد", "المستوى", 1, 100),
    memorization: text(body.memorization, "الحفظ", 0, 200, false),
    guardian: text(body.guardian || "غير محدد", "ولي الأمر", 1, 160),
    phone: validPhone(body.phone, false),
    parent_user_id: null,
    previous_circle: text(body.previousCircle, "الحلقة السابقة", 0, 160, false),
    previous_memorization: text(body.previousMemorization, "الحفظ السابق", 0, 200, false),
    father_name: text(body.fatherName, "اسم الأب", 0, 160, false),
    mother_name: text(body.motherName, "اسم الأم", 0, 160, false),
    family_members: text(body.familyMembers, "أفراد الأسرة", 0, 80, false),
    center_members: text(body.centerMembers, "الملتزمون بالمركز", 0, 80, false),
    provider_job: text(body.providerJob, "عمل المعيل", 0, 200, false),
    education: text(body.education, "الدراسة", 0, 160, false),
    birth_place: text(body.birthPlace, "بلد التولد", 0, 160, false),
    residence: text(body.residence, "السكن", 0, 160, false),
    health_status: text(body.healthStatus, "الوضع الصحي", 0, 500, false),
    current_memorization: text(body.currentMemorization, "الحفظ الحالي", 0, 200, false),
    tajweed: text(body.tajweed, "التجويد", 0, 200, false),
    student_notes: text(body.notes, "الملاحظات", 0, 1000, false),
    status: text(body.status, "الحالة", 0, 100, false),
    previous_status: text(body.previousStatus, "الحالة السابقة", 0, 100, false),
    mushaf: text(body.mushaf, "المصحف", 0, 100, false),
    nearby_home: text(body.nearbyHome, "قرب المنزل", 0, 100, false)
  };
}

async function gradePayload(body: any) {
  const studentId = integer(body.studentId, "الطالب", 1);
  const student = await ensureStudent(studentId);
  const evaluationType = text(body.evaluationType || "سبر مستوى", "نوع التقييم", 2, 80);
  if (!["سبر مستوى", "سبر إداري"].includes(evaluationType)) httpError(400, "نوع التقييم غير صالح");
  const result = integer(body.result, "النتيجة", 0, 100);
  let partOrLevel = text(body.partOrLevel, evaluationType === "سبر إداري" ? "الجزء" : "المستوى", 2, 240);
  if (evaluationType === "سبر إداري") {
    partOrLevel = normalizePart(partOrLevel);
    if (!administrativeParts.has(partOrLevel)) httpError(400, "قيمة الجزء غير معتمدة");
  } else if (!probeLevels.has(partOrLevel)) {
    httpError(400, "قيمة المستوى غير معتمدة");
  }
  const rating = ratingFor(result);
  return {
    student,
    row: {
      student_id: studentId,
      evaluation_type: evaluationType,
      assessment_date: validDate(body.assessmentDate || todayIso(), "تاريخ التقييم"),
      assessment_circle_id: Number(student.circle_id),
      memorization: 0,
      recitation: 0,
      behavior: 0,
      result,
      rating,
      part_or_level: partOrLevel,
      level_number: evaluationType === "سبر مستوى" ? probeLevels.get(partOrLevel) : null,
      examiner: text(body.examiner, "الفاحص", 0, 160, false),
      hijri_date: currentHijriDate(),
      honored: text(body.honored, "التكريم", 0, 120, false),
      certificate_status: "",
      notes: "",
      message: gradeMessage(evaluationType, student.name, partOrLevel, result, rating)
    }
  };
}

function telegramConfigurationStatus() {
  if (!TELEGRAM_SEND_ENABLED) return { configured: false, reason: "disabled" };
  if (!TELEGRAM_BOT_TOKEN || !TELEGRAM_CHAT_ID) return { configured: false, reason: "missing_credentials" };
  return { configured: true, reason: "ready" };
}

async function postTelegram(payload: Record<string, unknown>) {
  const response = await fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok || !data.ok) throw new Error(data.description || `Telegram HTTP ${response.status}`);
  return data.result || {};
}

async function sendTelegramGradeMessage(message: string) {
  const config = telegramConfigurationStatus();
  if (!config.configured) {
    return {
      sent: false,
      status: config.reason === "disabled" ? "معطل" : "غير مهيأ",
      error: config.reason === "disabled" ? "إرسال تلغرام معطل" : "بيانات بوت تلغرام أو المجموعة غير مضبوطة",
      messageId: ""
    };
  }
  const payload: Record<string, unknown> = {
    chat_id: TELEGRAM_CHAT_ID,
    text: String(message || "").slice(0, 4096),
    link_preview_options: { is_disabled: true }
  };
  if (/^\d+$/.test(TELEGRAM_MESSAGE_THREAD_ID)) payload.message_thread_id = Number(TELEGRAM_MESSAGE_THREAD_ID);
  try {
    const result = await postTelegram({ ...payload, parse_mode: "Markdown" });
    return { sent: true, status: "تم", error: "", messageId: String(result.message_id || "") };
  } catch (firstError) {
    try {
      const result = await postTelegram(payload);
      return { sent: true, status: "تم", error: "", messageId: String(result.message_id || "") };
    } catch (error) {
      return { sent: false, status: "فشل", error: String(error?.message || error).slice(0, 500), messageId: "" };
    }
  }
}

async function syncTeacherAccount(profileId: number, payload: any) {
  const { data: existing, error: existingError } = await service.from("teachers").select("*").eq("user_id", profileId).maybeSingle();
  assertDb(existingError);
  if (payload.role !== "teacher") {
    if (existing) {
      const { error } = await service.from("teachers").delete().eq("id", existing.id);
      assertDb(error);
    }
    return;
  }
  let teacher = existing;
  if (!teacher) {
    const { data, error } = await service.from("teachers").insert({
      user_id: profileId,
      display_name: payload.fullName,
      phone: payload.phone || "",
      specialty: "تعليم القرآن الكريم",
      created_at: nowIso()
    }).select("*").single();
    assertDb(error);
    teacher = data;
  } else {
    const { error } = await service.from("teachers").update({ display_name: payload.fullName, phone: payload.phone || "" }).eq("id", teacher.id);
    assertDb(error);
  }
  const { error: deleteError } = await service.from("teacher_circles").delete().eq("teacher_id", teacher.id);
  assertDb(deleteError);
  if (payload.circleIds.length) {
    const { error: linkError } = await service.from("teacher_circles").insert(payload.circleIds.map((circleId: number) => ({ teacher_id: teacher.id, circle_id: circleId })));
    assertDb(linkError);
  }
}

async function createAuthUser(email: string, password: string, fullName: string, role: string) {
  const { data, error } = await service.auth.admin.createUser({
    email,
    password,
    email_confirm: true,
    user_metadata: { full_name: fullName },
    app_metadata: { role }
  });
  if (error || !data.user) httpError(400, error?.message || "تعذر إنشاء حساب الدخول");
  return data.user;
}

async function handleApi(req: Request, path: string, method: string, body: any) {
  if (path === "/api/public" && method === "GET") return getPublicPayload();

  if (path === "/api/auth/me" && method === "GET") {
    const profile = await currentProfile(req, false);
    return { user: profile ? sessionShape(profile) : null };
  }

  if (path === "/api/auth/login" && method === "POST") {
    const profile = await currentProfile(req, true);
    await writeAudit(req, profile, "login", "user", Number(profile.id), `تسجيل دخول: ${profile.full_name}`);
    return { user: sessionShape(profile) };
  }

  if (path === "/api/auth/logout" && method === "POST") {
    const profile = await currentProfile(req, true);
    await writeAudit(req, profile, "logout", "user", Number(profile.id), `تسجيل خروج: ${profile.full_name}`);
    return { ok: true };
  }

  if (path === "/api/auth/change-password" && method === "POST") {
    const profile = await currentProfile(req, true);
    const { error } = await service.from("profiles").update({ must_change_password: false }).eq("id", profile.id);
    assertDb(error);
    await writeAudit(req, profile, "update", "user", Number(profile.id), "تغيير كلمة المرور");
    return { ok: true };
  }

  if (path === "/api/register" && method === "POST") httpError(403, "إنشاء الحسابات متاح لإدارة المركز فقط");

  if (path === "/api/applications" && method === "POST") {
    const rateKey = `${requestIp(req) || "unknown"}:applications`;
    const { data: allowed, error: rateError } = await service.rpc("consume_rate_limit", { p_key: rateKey, p_window_seconds: 600, p_limit: 20 });
    assertDb(rateError);
    if (!allowed) httpError(429, "عدد الطلبات كبير، حاول لاحقًا");
    const payload = {
      student_name: text(body.studentName, "اسم الطالب", 2, 120),
      birth_date: validDate(body.birthDate, "تاريخ الميلاد"),
      age: integer(body.age, "العمر", 4, 100),
      guardian_name: text(body.guardianName, "اسم ولي الأمر", 2, 120),
      phone: validPhone(body.phone, true),
      email: validEmail(body.email, false) || null,
      city: text(body.city, "المدينة", 2, 120),
      course: text(body.course, "الدورة", 2, 120),
      level: text(body.level, "المستوى", 2, 80),
      preferred_time: text(body.preferredTime, "الفترة المفضلة", 2, 80),
      previous_experience: text(body.previousExperience, "الخبرة السابقة", 0, 500, false),
      health_notes: text(body.healthNotes, "الملاحظات الصحية", 0, 500, false),
      status: "جديد",
      created_at: nowIso()
    };
    const { data, error } = await service.from("applications").insert(payload).select("id").single();
    assertDb(error);
    await writeAudit(req, null, "create", "application", Number(data.id), `طلب تسجيل جديد للطالب: ${payload.student_name}`);
    return { ok: true };
  }

  const profile = await currentProfile(req, true);

  if (path === "/api/dashboard" && method === "GET") return getDashboard(profile);
  if (path === "/api/audit-logs" && method === "GET") {
    requireRole(profile, "admin");
    const { data, error } = await service.from("audit_logs").select("*").order("created_at", { ascending: false }).limit(150);
    assertDb(error);
    return { logs: data || [] };
  }

  const circleMatch = path.match(/^\/api\/circles(?:\/(\d+))?$/);
  if (circleMatch) {
    requireRole(profile, "admin");
    const id = circleMatch[1] ? Number(circleMatch[1]) : null;
    if (method === "POST" && !id) {
      const payload = { name: text(body.name, "اسم الحلقة", 2, 120), schedule: text(body.schedule || "يحدد لاحقًا", "الموعد", 2, 160), created_at: nowIso() };
      const { data, error } = await service.from("circles").insert(payload).select("id").single();
      assertDb(error);
      await writeAudit(req, profile, "create", "circle", Number(data.id), `إضافة حلقة: ${payload.name}`);
      return { id: Number(data.id) };
    }
    if (!id) httpError(400, "الحلقة غير صالحة");
    await ensureCircle(id);
    if (method === "PATCH") {
      const payload = { name: text(body.name, "اسم الحلقة", 2, 120), schedule: text(body.schedule || "يحدد لاحقًا", "الموعد", 2, 160) };
      const { error } = await service.from("circles").update(payload).eq("id", id);
      assertDb(error);
      await writeAudit(req, profile, "update", "circle", id, `تعديل حلقة: ${payload.name}`);
      return { ok: true };
    }
    if (method === "DELETE") {
      const [{ count: studentCount, error: studentError }, { count: linkCount, error: linkError }] = await Promise.all([
        service.from("students").select("id", { count: "exact", head: true }).eq("circle_id", id),
        service.from("teacher_circles").select("teacher_id", { count: "exact", head: true }).eq("circle_id", id)
      ]);
      assertDb(studentError); assertDb(linkError);
      if ((studentCount || 0) + (linkCount || 0) > 0) httpError(409, "لا يمكن حذف الحلقة لوجود طلاب أو معلمين مرتبطين بها");
      const { error } = await service.from("circles").delete().eq("id", id);
      assertDb(error);
      await writeAudit(req, profile, "delete", "circle", id, `حذف حلقة رقم ${id}`);
      return { ok: true };
    }
  }

  if (path === "/api/students/import" && method === "POST") {
    requireRole(profile, "admin");
    if (!Array.isArray(body.students) || !body.students.length) httpError(400, "ملف الطلاب لا يحتوي على بيانات");
    if (body.students.length > 500) httpError(400, "الحد الأقصى للاستيراد في المرة الواحدة هو 500 طالب");

    // نتحقق من كامل الدفعة قبل أي كتابة حتى لا ينتج استيراد جزئي عند وجود صف غير صالح.
    const payloads = body.students.map((student: any) => studentPayload(student));
    const circleIds = [...new Set(payloads.map((student: any) => Number(student.circle_id)))];
    const { data: circles, error: circlesError } = await service.from("circles").select("id").in("id", circleIds);
    assertDb(circlesError);
    const availableCircleIds = new Set((circles || []).map((circle: any) => Number(circle.id)));
    if (circleIds.some((id) => !availableCircleIds.has(id))) httpError(400, "يتضمن الملف حلقة غير موجودة");

    const { data: existingStudents, error: existingError } = await service
      .from("students")
      .select("name,circle_id")
      .in("circle_id", circleIds);
    assertDb(existingError);
    const knownKeys = new Set((existingStudents || []).map((student: any) => (
      `${Number(student.circle_id)}:${normalizeMatchText(student.name)}`
    )));
    const skippedNames: string[] = [];
    const rowsToInsert: any[] = [];

    payloads.forEach((student: any) => {
      const key = `${Number(student.circle_id)}:${normalizeMatchText(student.name)}`;
      if (knownKeys.has(key)) {
        skippedNames.push(student.name);
        return;
      }
      knownKeys.add(key);
      rowsToInsert.push({ ...student, created_at: nowIso() });
    });

    let insertedRows: any[] = [];
    if (rowsToInsert.length) {
      const { data, error } = await service.from("students").insert(rowsToInsert).select("id,name,circle_id");
      assertDb(error);
      insertedRows = data || [];
    }
    await writeAudit(
      req,
      profile,
      "import",
      "student",
      null,
      `استيراد طلاب من Excel: أضيف ${insertedRows.length} وتجاوز ${skippedNames.length} مكررًا`
    );
    return {
      importedCount: insertedRows.length,
      skippedCount: skippedNames.length,
      skippedNames: skippedNames.slice(0, 50)
    };
  }

  const studentCircleMatch = path.match(/^\/api\/students\/(\d+)\/circle$/);
  if (studentCircleMatch && method === "PATCH") {
    requireRole(profile, "admin");
    const id = Number(studentCircleMatch[1]);
    const student = await ensureStudent(id);
    const oldCircle = await ensureCircle(Number(student.circle_id));
    const circleId = integer(body.circleId, "الحلقة", 1);
    const newCircle = await ensureCircle(circleId);
    if (Number(student.circle_id) !== circleId) {
      const { error } = await service.from("students").update({ previous_circle: oldCircle.name || student.previous_circle || "", circle_id: circleId }).eq("id", id);
      assertDb(error);
      await writeAudit(req, profile, "update", "student", id, `نقل الطالب ${student.name} من حلقة ${oldCircle.name} إلى حلقة ${newCircle.name}`);
    }
    return { ok: true };
  }

  const studentMatch = path.match(/^\/api\/students(?:\/(\d+))?$/);
  if (studentMatch) {
    requireRole(profile, "admin");
    const id = studentMatch[1] ? Number(studentMatch[1]) : null;
    if (method === "POST" && !id) {
      const payload = studentPayload(body);
      await ensureCircle(payload.circle_id);
      const { data, error } = await service.from("students").insert({ ...payload, created_at: nowIso() }).select("id").single();
      assertDb(error);
      await writeAudit(req, profile, "create", "student", Number(data.id), `إضافة طالب: ${payload.name}`);
      return { id: Number(data.id) };
    }
    if (!id) httpError(400, "الطالب غير صالح");
    await ensureStudent(id);
    if (method === "PATCH") {
      const payload = studentPayload(body);
      await ensureCircle(payload.circle_id);
      const { error } = await service.from("students").update(payload).eq("id", id);
      assertDb(error);
      await writeAudit(req, profile, "update", "student", id, `تعديل طالب: ${payload.name}`);
      return { ok: true };
    }
    if (method === "DELETE") {
      const { error } = await service.from("students").delete().eq("id", id);
      assertDb(error);
      await writeAudit(req, profile, "delete", "student", id, `حذف طالب رقم ${id}`);
      return { ok: true };
    }
  }

  const certificateMatch = path.match(/^\/api\/grades\/(\d+)\/certificate$/);
  if (certificateMatch && method === "PATCH") {
    requireRole(profile, "admin");
    const id = Number(certificateMatch[1]);
    const { data: grade, error: gradeError } = await service.from("grades").select("student_id").eq("id", id).maybeSingle();
    assertDb(gradeError);
    if (!grade) httpError(404, "التقييم غير موجود");
    const student = await ensureStudent(Number(grade.student_id));
    const { error } = await service.from("grades").update({ certificate_status: "تم" }).eq("id", id);
    assertDb(error);
    await writeAudit(req, profile, "update", "grade", id, `تصدير شهادة الطالب: ${student.name}`);
    return { ok: true, certificateStatus: "تم" };
  }

  const gradeMatch = path.match(/^\/api\/grades(?:\/(\d+))?$/);
  if (gradeMatch) {
    requireRole(profile, "admin", "teacher");
    const id = gradeMatch[1] ? Number(gradeMatch[1]) : null;
    if (method === "POST" && !id) {
      const parsed = await gradePayload(body);
      if (profile.role === "teacher") {
        const ids = await getTeacherCircleIds(Number(profile.id));
        if (!ids.includes(Number(parsed.student.circle_id))) httpError(403, "يمكنك تقييم طلاب حلقاتك فقط");
      }
      const insertRow = {
        ...parsed.row,
        teacher_user_id: Number(profile.id),
        telegram_status: "قيد الإرسال",
        telegram_error: "",
        telegram_message_id: "",
        created_at: nowIso()
      };
      const { data, error } = await service.from("grades").insert(insertRow).select("id").single();
      assertDb(error);
      const gradeId = Number(data.id);
      const telegram = await sendTelegramGradeMessage(parsed.row.message);
      const { error: telegramError } = await service.from("grades").update({
        telegram_status: telegram.status,
        telegram_error: telegram.error || "",
        telegram_sent_at: telegram.sent ? nowIso() : null,
        telegram_message_id: telegram.messageId || ""
      }).eq("id", gradeId);
      assertDb(telegramError);
      await writeAudit(req, profile, "create", "grade", gradeId, `إضافة تقييم للطالب: ${parsed.student.name}${telegram.sent ? " وإرسال الرسالة إلى تلغرام" : " - تعذر إرسال رسالة تلغرام"}`);
      return { id: gradeId, telegram };
    }
    if (!id) httpError(400, "التقييم غير صالح");
    const { data: existing, error: existingError } = await service.from("grades").select("*").eq("id", id).maybeSingle();
    assertDb(existingError);
    if (!existing) httpError(404, "التقييم غير موجود");
    if (profile.role === "teacher" && Number(existing.teacher_user_id) !== Number(profile.id)) httpError(403, "يمكنك تعديل أو حذف العلامات التي أدخلتها أنت فقط");
    if (method === "PATCH") {
      const parsed = await gradePayload(body);
      if (profile.role === "teacher") {
        const ids = await getTeacherCircleIds(Number(profile.id));
        if (!ids.includes(Number(parsed.student.circle_id))) httpError(403, "يمكنك تقييم طلاب حلقاتك فقط");
      }
      const { error } = await service.from("grades").update({ ...parsed.row, certificate_status: "" }).eq("id", id);
      assertDb(error);
      await writeAudit(req, profile, "update", "grade", id, `تعديل تقييم الطالب: ${parsed.student.name}`);
      return { ok: true };
    }
    if (method === "DELETE") {
      const student = await ensureStudent(Number(existing.student_id));
      const { error } = await service.from("grades").delete().eq("id", id);
      assertDb(error);
      await writeAudit(req, profile, "delete", "grade", id, `حذف تقييم الطالب: ${student.name}`);
      return { ok: true };
    }
  }

  const userMatch = path.match(/^\/api\/users(?:\/(\d+))?$/);
  if (userMatch) {
    requireRole(profile, "admin");
    const id = userMatch[1] ? Number(userMatch[1]) : null;
    const fullName = text(body.fullName, "الاسم الكامل", 3, 160);
    const email = validEmail(body.email, true);
    const phone = validPhone(body.phone, false);
    const role = text(body.role, "الصلاحية", 3, 20);
    if (!["admin", "teacher"].includes(role)) httpError(400, "الصلاحية غير صالحة");
    const circleIds = idArray(body.circleIds, role === "teacher");
    await Promise.all(circleIds.map(ensureCircle));
    const password = String(body.password || "");
    if (!id && (password.length < 6 || password.length > 72)) httpError(400, "كلمة المرور يجب أن تكون بين 6 و72 حرفًا");
    const accountPayload = {
      fullName, email, phone, role, circleIds,
      isActive: boolValue(body.isActive, true),
      mustChangePassword: boolValue(body.mustChangePassword, true)
    };

    if (method === "POST" && !id) {
      const authUser = await createAuthUser(email, password, fullName, role);
      const { data, error } = await service.from("profiles").insert({
        auth_user_id: authUser.id,
        full_name: fullName,
        email,
        phone,
        role,
        is_active: accountPayload.isActive,
        must_change_password: accountPayload.mustChangePassword,
        created_at: nowIso()
      }).select("id").single();
      if (error) {
        await service.auth.admin.deleteUser(authUser.id).catch(() => {});
        assertDb(error);
      }
      const profileId = Number(data.id);
      await syncTeacherAccount(profileId, accountPayload);
      await writeAudit(req, profile, "create", "user", profileId, `إنشاء حساب ${role === "admin" ? "مدير" : "معلم"}: ${fullName}`);
      return { id: profileId };
    }

    if (!id || method !== "PATCH") httpError(400, "الحساب غير صالح");
    const { data: current, error: currentError } = await service.from("profiles").select("*").eq("id", id).maybeSingle();
    assertDb(currentError);
    if (!current) httpError(404, "الحساب غير موجود");
    if (current.role === "admin" && (role !== "admin" || !accountPayload.isActive)) {
      const { count, error } = await service.from("profiles").select("id", { count: "exact", head: true }).eq("role", "admin").eq("is_active", true);
      assertDb(error);
      if ((count || 0) <= 1) httpError(400, "لا يمكن تعطيل أو تغيير صلاحية آخر مدير نشط");
    }
    let authUserId = current.auth_user_id;
    if (authUserId) {
      const updates: any = { email, user_metadata: { full_name: fullName }, app_metadata: { role } };
      if (password) {
        if (password.length < 6 || password.length > 72) httpError(400, "كلمة المرور يجب أن تكون بين 6 و72 حرفًا");
        updates.password = password;
      }
      const { error } = await service.auth.admin.updateUserById(authUserId, updates);
      if (error) httpError(400, error.message);
    } else if (accountPayload.isActive || password) {
      if (password.length < 6 || password.length > 72) httpError(400, "أدخل كلمة مرور للحساب الذي سيتم تفعيله");
      const authUser = await createAuthUser(email, password, fullName, role);
      authUserId = authUser.id;
    }
    const { error: updateError } = await service.from("profiles").update({
      auth_user_id: authUserId || null,
      full_name: fullName,
      email,
      phone,
      role,
      is_active: accountPayload.isActive,
      must_change_password: accountPayload.mustChangePassword
    }).eq("id", id);
    assertDb(updateError);
    await syncTeacherAccount(id, accountPayload);
    await writeAudit(req, profile, "update", "user", id, `تحديث حساب ${fullName}`);
    return { ok: true };
  }

  const teacherMatch = path.match(/^\/api\/teachers(?:\/(\d+))?$/);
  if (teacherMatch) {
    requireRole(profile, "admin");
    if (method === "POST") httpError(400, "أنشئ حساب المعلم من صفحة الحسابات وحدد حلقاته");
    const id = Number(teacherMatch[1] || 0);
    if (!id) httpError(400, "المعلم غير صالح");
    const { data: teacher, error: teacherError } = await service.from("teachers").select("*").eq("id", id).maybeSingle();
    assertDb(teacherError);
    if (!teacher) httpError(404, "المعلم غير موجود");
    if (method === "PATCH") {
      const circleIds = idArray(body.circleIds, true);
      await Promise.all(circleIds.map(ensureCircle));
      const name = text(body.name, "اسم المعلم", 2, 160);
      const phone = validPhone(body.phone, false);
      const specialty = text(body.specialty, "التخصص", 0, 160, false);
      const { error: teacherUpdateError } = await service.from("teachers").update({ display_name: name, phone, specialty }).eq("id", id);
      assertDb(teacherUpdateError);
      const { error: profileUpdateError } = await service.from("profiles").update({ full_name: name, phone }).eq("id", teacher.user_id);
      assertDb(profileUpdateError);
      await service.from("teacher_circles").delete().eq("teacher_id", id);
      const { error: linkError } = await service.from("teacher_circles").insert(circleIds.map((circleId: number) => ({ teacher_id: id, circle_id: circleId })));
      assertDb(linkError);
      await writeAudit(req, profile, "update", "teacher", id, `تعديل المعلم: ${name}`);
      return { ok: true };
    }
    if (method === "DELETE") {
      const { data: account } = await service.from("profiles").select("auth_user_id").eq("id", teacher.user_id).maybeSingle();
      if (account?.auth_user_id) await service.auth.admin.deleteUser(account.auth_user_id).catch(() => {});
      const { error } = await service.from("profiles").delete().eq("id", teacher.user_id);
      assertDb(error);
      await writeAudit(req, profile, "delete", "teacher", id, `حذف حساب معلم رقم ${id}`);
      return { ok: true };
    }
  }

  const bookPdfMatch = path.match(/^\/api\/books\/(\d+)\/pdf$/);
  if (bookPdfMatch) {
    const id = Number(bookPdfMatch[1]);
    requireRole(profile, "admin");
    const book = await ensureBook(id);
    if (method === "PUT") {
      const storageName = text(body.storageName || `book-${id}.pdf`, "اسم التخزين", 5, 240);
      const fileName = text(body.fileName || `${book.title}.pdf`, "اسم الملف", 1, 240);
      const size = integer(body.size || 0, "حجم الملف", 1, 100 * 1024 * 1024);
      const { error } = await service.from("books").update({
        pdf_file_name: fileName,
        pdf_storage_name: storageName,
        pdf_size: size,
        pdf_uploaded_at: nowIso()
      }).eq("id", id);
      assertDb(error);
      await writeAudit(req, profile, "upload", "book", id, `رفع ملف PDF للكتاب: ${book.title}`);
      return { ok: true, fileName, size };
    }
    if (method === "DELETE") {
      if (book.pdf_storage_name) await service.storage.from("library").remove([book.pdf_storage_name]);
      const { error } = await service.from("books").update({ pdf_file_name: null, pdf_storage_name: null, pdf_size: null, pdf_uploaded_at: null }).eq("id", id);
      assertDb(error);
      await writeAudit(req, profile, "delete", "book_pdf", id, `حذف ملف PDF للكتاب: ${book.title}`);
      return { ok: true };
    }
  }

  const bookMatch = path.match(/^\/api\/books(?:\/(\d+))?$/);
  if (bookMatch) {
    requireRole(profile, "admin");
    const id = bookMatch[1] ? Number(bookMatch[1]) : null;
    const payload = method !== "DELETE" ? {
      title: text(body.title, "عنوان المرجع", 2, 160),
      category: text(body.category, "التصنيف", 2, 80),
      author: text(body.author, "المؤلف", 2, 120),
      description: text(body.description, "الوصف", 5, 1000)
    } : null;
    if (method === "POST" && !id) {
      const { data, error } = await service.from("books").insert({ ...payload, created_at: nowIso() }).select("id").single();
      assertDb(error);
      await writeAudit(req, profile, "create", "book", Number(data.id), `إضافة مرجع: ${payload!.title}`);
      return { id: Number(data.id) };
    }
    if (!id) httpError(400, "المرجع غير صالح");
    const book = await ensureBook(id);
    if (method === "PATCH") {
      const { error } = await service.from("books").update(payload).eq("id", id);
      assertDb(error);
      await writeAudit(req, profile, "update", "book", id, `تعديل مرجع: ${payload!.title}`);
      return { ok: true };
    }
    if (method === "DELETE") {
      if (book.pdf_storage_name) await service.storage.from("library").remove([book.pdf_storage_name]);
      const { error } = await service.from("books").delete().eq("id", id);
      assertDb(error);
      await writeAudit(req, profile, "delete", "book", id, `حذف مرجع: ${book.title}`);
      return { ok: true };
    }
  }

  const announcementMatch = path.match(/^\/api\/announcements(?:\/(\d+))?$/);
  if (announcementMatch) {
    requireRole(profile, "admin");
    const id = announcementMatch[1] ? Number(announcementMatch[1]) : null;
    const payload = method !== "DELETE" ? {
      title: text(body.title, "عنوان الإعلان", 2, 160),
      date: validDate(body.date, "تاريخ الإعلان"),
      content: text(body.content, "محتوى الإعلان", 5, 1200)
    } : null;
    if (method === "POST" && !id) {
      const { data, error } = await service.from("announcements").insert({ ...payload, created_at: nowIso() }).select("id").single();
      assertDb(error);
      await writeAudit(req, profile, "create", "announcement", Number(data.id), `نشر إعلان: ${payload!.title}`);
      return { id: Number(data.id) };
    }
    if (!id) httpError(400, "الإعلان غير صالح");
    if (method === "PATCH") {
      const { error } = await service.from("announcements").update(payload).eq("id", id);
      assertDb(error);
      await writeAudit(req, profile, "update", "announcement", id, `تعديل إعلان: ${payload!.title}`);
      return { ok: true };
    }
    if (method === "DELETE") {
      const { error } = await service.from("announcements").delete().eq("id", id);
      assertDb(error);
      await writeAudit(req, profile, "delete", "announcement", id, `حذف إعلان رقم ${id}`);
      return { ok: true };
    }
  }

  const applicationMatch = path.match(/^\/api\/applications\/(\d+)\/status$/);
  if (applicationMatch && method === "PATCH") {
    requireRole(profile, "admin");
    const id = Number(applicationMatch[1]);
    const status = text(body.status, "حالة الطلب", 2, 40);
    if (!["جديد", "قيد المراجعة", "مقبول", "مرفوض"].includes(status)) httpError(400, "حالة الطلب غير صالحة");
    const { error } = await service.from("applications").update({ status }).eq("id", id);
    assertDb(error);
    await writeAudit(req, profile, "update", "application", id, `تحديث حالة طلب التسجيل إلى ${status}`);
    return { ok: true };
  }

  if (path === "/api/admin/backup" && method === "GET") {
    requireRole(profile, "admin");
    const tableNames = ["profiles", "circles", "teachers", "teacher_circles", "students", "grades", "books", "announcements", "applications", "audit_logs"];
    const backup: Record<string, unknown> = { schemaVersion: "4.0.0", exportedAt: nowIso() };
    for (const table of tableNames) {
      const { data, error } = await service.from(table).select("*").order(table === "teacher_circles" ? "teacher_id" : "id");
      assertDb(error);
      backup[table] = data || [];
    }
    const filename = `center-backup-${nowIso().replace(/[:.]/g, "-")}.json`;
    await writeAudit(req, profile, "backup", "database", null, `إنشاء نسخة احتياطية: ${filename}`);
    return { filename, backup };
  }

  httpError(404, "المسار غير موجود");
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders(req) });
  if (req.method !== "POST") return json(req, { error: "طريقة الطلب غير مدعومة" }, 405);
  try {
    const envelope = await req.json();
    const path = String(envelope?.path || "");
    const method = String(envelope?.method || "GET").toUpperCase();
    const body = envelope?.body || {};
    if (!path.startsWith("/api/")) httpError(400, "مسار الطلب غير صالح");
    const result = await handleApi(req, path, method, body);
    return json(req, result, 200);
  } catch (error) {
    const status = error instanceof ApiError ? error.status : 500;
    if (status >= 500) console.error(error);
    return json(req, { error: error?.message || "حدث خطأ داخلي" }, status);
  }
});
