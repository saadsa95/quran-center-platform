
const roleLabels = {
  guest: "زائر",
  admin: "مدير",
  teacher: "معلم"
};

const permissions = {
  guest: ["home", "about", "vision", "login", "library", "announcements", "registration", "contact"],
  admin: ["home", "students", "teachers", "grades", "library", "announcements", "registration", "accounts", "reports", "audit"],
  teacher: ["home", "students", "teachers", "grades", "library", "announcements", "registration"]
};

const pageMeta = {
  home: { title: "لوحة التحكم", eyebrow: "نظام الإدارة" },
  about: { title: "من نحن", eyebrow: "هوية المركز" },
  vision: { title: "الرؤية والهدف", eyebrow: "التوجه الاستراتيجي" },
  login: { title: "تسجيل الدخول", eyebrow: "الوصول إلى المنصة" },
  students: { title: "الطلاب والطلبات", eyebrow: "الإدارة التعليمية" },
  teachers: { title: "المدرسون والحلقات", eyebrow: "تنظيم الكوادر" },
  grades: { title: "التقييمات والعلامات", eyebrow: "متابعة الأداء" },
  library: { title: "المكتبة", eyebrow: "المحتوى العلمي" },
  announcements: { title: "الإعلانات", eyebrow: "التواصل المؤسسي" },
  registration: { title: "تسجيل الطلاب", eyebrow: "الخدمات الإلكترونية" },
  accounts: { title: "الحسابات والصلاحيات", eyebrow: "إدارة المستخدمين" },
  reports: { title: "التقارير", eyebrow: "مؤشرات الأداء" },
  audit: { title: "سجل النشاط", eyebrow: "الرقابة والتدقيق" },
  contact: { title: "التواصل", eyebrow: "القنوات الرسمية" }
};

const guestSession = { role: "guest", fullName: "زائر", email: "" };
const guestBrowsePages = ["home", "about", "vision", "library", "announcements", "registration", "contact"];

const elements = {
  navLinks: [...document.querySelectorAll("[data-nav-target]")],
  pageSections: [...document.querySelectorAll(".page-section")],
  roleScopedBlocks: [...document.querySelectorAll("[data-roles]")],
  roleBadge: document.getElementById("roleBadge"),
  sessionName: document.getElementById("sessionName"),
  sessionMeta: document.getElementById("sessionMeta"),
  logoutBtn: document.getElementById("logoutBtn"),
  changePasswordBtn: document.getElementById("changePasswordBtn"),
  passwordModal: document.getElementById("passwordModal"),
  changePasswordForm: document.getElementById("changePasswordForm"),
  closePasswordModalBtn: document.getElementById("closePasswordModalBtn"),
  passwordModalNote: document.getElementById("passwordModalNote"),
  authMessage: document.getElementById("authMessage"),
  loginForm: document.getElementById("loginForm"),
  studentForm: document.getElementById("studentForm"),
  importStudentsExcelBtn: document.getElementById("importStudentsExcelBtn"),
  importStudentsExcelInput: document.getElementById("importStudentsExcelInput"),
  studentImportStatus: document.getElementById("studentImportStatus"),
  circleForm: document.getElementById("circleForm"),
  teacherForm: document.getElementById("teacherForm"),
  gradeForm: document.getElementById("gradeForm"),
  bookForm: document.getElementById("bookForm"),
  bookPdfInput: document.getElementById("bookPdfInput"),
  bookPdfReplaceInput: document.getElementById("bookPdfReplaceInput"),
  announcementForm: document.getElementById("announcementForm"),
  studentCircleSelect: document.getElementById("studentCircleSelect"),
  teacherCircleSelect: document.getElementById("teacherCircleSelect"),
  teacherAccountSelect: document.getElementById("teacherAccountSelect"),
  studentSelect: document.getElementById("studentSelect"),
  gradeCircleSelect: document.getElementById("gradeCircleSelect"),
  gradeTeacherDisplay: document.getElementById("gradeTeacherDisplay"),
  studentSearchInput: document.getElementById("studentSearchInput"),
  studentFilterCircle: document.getElementById("studentFilterCircle"),
  gradeSearchInput: document.getElementById("gradeSearchInput"),
  gradeFilterCircle: document.getElementById("gradeFilterCircle"),
  gradeFilterType: document.getElementById("gradeFilterType"),
  gradeFilterCertificate: document.getElementById("gradeFilterCertificate"),
  studentsTableBody: document.getElementById("studentsTableBody"),
  circleGroups: document.getElementById("circleGroups"),
  circlesList: document.getElementById("circlesList"),
  teachersList: document.getElementById("teachersList"),
  gradesList: document.getElementById("gradesList"),
  applicationsList: document.getElementById("applicationsList"),
  booksList: document.getElementById("booksList"),
  announcementsList: document.getElementById("announcementsList"),
  accountsTableBody: document.getElementById("accountsTableBody"),
  reportsSummary: document.getElementById("reportsSummary"),
  reportsCards: document.getElementById("reportsCards"),
  auditLogsList: document.getElementById("auditLogsList"),
  teacherCircleSummary: document.getElementById("teacherCircleSummary"),
  studentsCount: document.getElementById("studentsCount"),
  teachersCount: document.getElementById("teachersCount"),
  announcementCount: document.getElementById("announcementCount"),
  huffazCount: document.getElementById("huffazCount"),
  exportBtn: document.getElementById("exportBtn"),
  backupBtn: document.getElementById("backupBtn"),
  resetBtn: document.getElementById("resetBtn"),
  toast: document.getElementById("toast"),
  editModal: document.getElementById("editModal"),
  editModalTitle: document.getElementById("editModalTitle"),
  editForm: document.getElementById("editForm"),
  editFormFields: document.getElementById("editFormFields"),
  closeModalBtn: document.getElementById("closeModalBtn"),
  appSidebar: document.getElementById("appSidebar"),
  sidebarToggle: document.getElementById("sidebarToggle"),
  sidebarOverlay: document.getElementById("sidebarOverlay"),
  pageTitle: document.getElementById("pageTitle"),
  pageEyebrow: document.getElementById("pageEyebrow"),
  liveClock: document.getElementById("liveClock"),
  userAvatar: document.getElementById("userAvatar"),
  loginSection: document.getElementById("loginSection"),
  contactSection: document.getElementById("contactSection"),
  portalNav: document.getElementById("portalNav"),
  accountForm: document.getElementById("accountForm"),
  accountRoleSelect: document.getElementById("accountRoleSelect"),
  accountCircleSelect: document.getElementById("accountCircleSelect"),
  accountModal: document.getElementById("accountModal"),
  accountEditForm: document.getElementById("accountEditForm"),
  accountEditCircleSelect: document.getElementById("accountEditCircleSelect"),
  closeAccountModalBtn: document.getElementById("closeAccountModalBtn"),
  evaluationTypeSelect: document.getElementById("evaluationTypeSelect"),
  gradeModeFields: [...document.querySelectorAll("[data-grade-modes]")],
  partOrLevelInput: document.getElementById("partOrLevelInput"),
  administrativePartSelect: document.getElementById("administrativePartSelect"),
  gradeResultInput: document.getElementById("gradeResultInput"),
  gradeRatingInput: document.getElementById("gradeRatingInput"),
  gradeMessageInput: document.getElementById("gradeMessageInput"),
  telegramDeliveryStatus: document.getElementById("telegramDeliveryStatus"),
  certificateStatusInput: document.getElementById("certificateStatusInput"),
  hijriDateInput: document.getElementById("hijriDateInput"),
  exportCertificatesBtn: document.getElementById("exportCertificatesBtn"),
  exportCertificatesFromExcelBtn: document.getElementById("exportCertificatesFromExcelBtn"),
  exportCertificatesFromExcelInput: document.getElementById("exportCertificatesFromExcelInput"),
  certificateExcelStatus: document.getElementById("certificateExcelStatus"),
  selectAllGradesBtn: document.getElementById("selectAllGradesBtn"),
  clearSelectedGradesBtn: document.getElementById("clearSelectedGradesBtn"),
  certificateTemplateSelect: document.getElementById("certificateTemplateSelect"),
  selectedGradesCount: document.getElementById("selectedGradesCount"),
  certificateFontStatus: document.getElementById("certificateFontStatus"),
  gradeSubmitBtn: document.getElementById("gradeSubmitBtn"),
  cancelGradeEditBtn: document.getElementById("cancelGradeEditBtn")
};

const state = {
  session: { ...guestSession },
  stats: { studentsCount: 0, teachersCount: 0, announcementCount: 0, huffazCount: 0 },
  students: [],
  circles: [],
  teachers: [],
  grades: [],
  books: [],
  announcements: [],
  applications: [],
  users: [],
  integrations: {},
  auditLogs: []
};

const initialPage = window.location.hash.replace(/^#/, "").trim();

const uiState = {
  activePage: initialPage || "home",
  studentSearch: "",
  studentCircle: "",
  gradeSearch: "",
  gradeCircle: "",
  gradeType: "",
  gradeCertificate: "",
  gradeEntryCircle: "",
  editingGradeId: null,
  editContext: null,
  selectedGradeIds: new Set(),
  pendingBookPdfId: null,
  guestInitialScrollDone: false
};

const applicationStatuses = ["جديد", "قيد المراجعة", "مقبول", "مرفوض"];

const auditActionLabels = {
  login: "دخول",
  logout: "خروج",
  register: "تسجيل",
  create: "إضافة",
  import: "استيراد",
  update: "تعديل",
  delete: "حذف",
  upload: "رفع ملف",
  backup: "نسخ احتياطي"
};

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

const editConfigs = {
  student: {
    title: "تعديل بيانات الطالب",
    endpoint: (id) => `/api/students/${id}`,
    itemLabel: (item) => item.name,
    fields: [
      { name: "name", label: "اسم الطالب", type: "text", required: true },
      { name: "birthYear", label: "سنة الميلاد", type: "number", min: 1900, max: 2200 },
      { name: "circleId", label: "الحلقة", type: "select", required: true, options: () => state.circles.map((circle) => ({ value: circle.id, label: circle.name })) },
      { name: "level", label: "المستوى", type: "text" },
      { name: "memorization", label: "الحفظ", type: "text" },
      { name: "status", label: "حالة الطالب", type: "text" },
      { name: "guardian", label: "ولي الأمر", type: "text" },
      { name: "phone", label: "الهاتف", type: "tel" },
      { name: "fatherName", label: "اسم الأب", type: "text" },
      { name: "motherName", label: "اسم الأم", type: "text" },
      { name: "familyMembers", label: "أفراد الأسرة", type: "text" },
      { name: "centerMembers", label: "الملتزمون بالمركز", type: "text" },
      { name: "providerJob", label: "عمل المعيل", type: "text" },
      { name: "education", label: "الدراسة", type: "text" },
      { name: "birthPlace", label: "بلد التولد", type: "text" },
      { name: "residence", label: "السكن", type: "text" },
      { name: "healthStatus", label: "الوضع الصحي", type: "text" },
      { name: "currentMemorization", label: "الحفظ الحالي", type: "text" },
      { name: "tajweed", label: "التجويد", type: "text" },
      { name: "previousCircle", label: "الحلقة السابقة", type: "text" },
      { name: "previousMemorization", label: "الحفظ السابق", type: "text" },
      { name: "previousStatus", label: "الحالة السابقة", type: "text" },
      { name: "mushaf", label: "المصحف", type: "text" },
      { name: "nearbyHome", label: "قرب المنزل", type: "text" },
      { name: "notes", label: "ملاحظات", type: "textarea" }
    ],
    payload: (values) => ({
      ...values,
      birthYear: values.birthYear ? Number(values.birthYear) : null,
      circleId: Number(values.circleId)
    })
  },
  circle: {
    title: "تعديل الحلقة",
    endpoint: (id) => `/api/circles/${id}`,
    itemLabel: (item) => item.name,
    fields: [
      { name: "name", label: "اسم الحلقة", type: "text", required: true },
      { name: "schedule", label: "الموعد", type: "text", required: true }
    ],
    payload: (values) => ({ name: values.name, schedule: values.schedule })
  },
  teacher: {
    title: "تعديل بيانات المدرس",
    endpoint: (id) => `/api/teachers/${id}`,
    itemLabel: (item) => item.display_name,
    fields: [
      { name: "name", label: "اسم المدرس", type: "text", required: true },
      { name: "phone", label: "الهاتف", type: "tel" },
      { name: "specialty", label: "التخصص", type: "text" },
      { name: "circleIds", label: "الحلقات", type: "multiselect", required: true, options: () => state.circles.map((circle) => ({ value: circle.id, label: circle.name })) }
    ],
    payload: (values) => ({
      name: values.name,
      phone: values.phone,
      specialty: values.specialty,
      circleIds: values.circleIds.map(Number)
    })
  },
  book: {
    title: "تعديل المرجع",
    endpoint: (id) => `/api/books/${id}`,
    itemLabel: (item) => item.title,
    fields: [
      { name: "title", label: "العنوان", type: "text", required: true },
      { name: "category", label: "التصنيف", type: "text", required: true },
      { name: "author", label: "المؤلف", type: "text", required: true },
      { name: "description", label: "الوصف", type: "textarea", required: true }
    ],
    payload: (values) => values
  },
  announcement: {
    title: "تعديل الإعلان",
    endpoint: (id) => `/api/announcements/${id}`,
    itemLabel: (item) => item.title,
    fields: [
      { name: "title", label: "العنوان", type: "text", required: true },
      { name: "date", label: "التاريخ", type: "date", required: true },
      { name: "content", label: "المحتوى", type: "textarea", required: true }
    ],
    payload: (values) => values
  }
};

function allowedPages() {
  return permissions[state.session.role] || permissions.guest;
}

function canAccess(page) {
  return allowedPages().includes(page);
}

function teacherUsers() {
  return state.users.filter((user) => user.role === "teacher");
}

function teacherCircleIds() {
  if (state.session.role !== "teacher") {
    return [];
  }
  return state.teachers.find((teacher) => Number(teacher.user_id) === Number(state.session.id))?.circleIds || [];
}

function visibleCircles() {
  if (state.session.role === "teacher") {
    const allowedIds = teacherCircleIds().map(Number);
    return state.circles.filter((circle) => allowedIds.includes(Number(circle.id)));
  }
  return state.circles;
}

function visibleStudents() {
  if (state.session.role === "teacher") {
    const allowedIds = teacherCircleIds().map(Number);
    return state.students.filter((student) => allowedIds.includes(Number(student.circle_id)));
  }
  return state.students;
}

function setToast(message, isError = false) {
  if (!elements.toast || !message) {
    return;
  }
  elements.toast.textContent = message;
  elements.toast.classList.remove("hidden", "error");
  elements.toast.classList.toggle("error", isError);
  clearTimeout(setToast.timer);
  setToast.timer = setTimeout(() => {
    elements.toast.classList.add("hidden");
  }, 2600);
}

function setAuthMessage(message, isError = false) {
  if (!elements.authMessage) {
    return;
  }
  elements.authMessage.textContent = message;
  elements.authMessage.classList.toggle("error", isError);
  setToast(message, isError);
}

async function api(path, options = {}) {
  if (!window.centerCloud) throw new Error("تعذر تحميل موصل Supabase");
  return window.centerCloud.api(path, options);
}

const spreadsheetFileMaxBytes = 10 * 1024 * 1024;
const spreadsheetRowLimit = 500;

const studentSpreadsheetAliases = {
  name: ["اسم الطالب", "الطالب", "الاسم الكامل", "الاسم", "student name", "student_name", "student", "name"],
  birthYear: ["سنة الميلاد", "عام الميلاد", "المواليد", "birth year", "birth_year"],
  circleId: ["رقم الحلقة", "معرف الحلقة", "circle id", "circle_id"],
  circleName: ["اسم الحلقة", "الحلقة", "circle name", "circle_name", "circle"],
  level: ["المستوى", "المستوى الدراسي", "level"],
  memorization: ["الحفظ", "مقدار الحفظ", "memorization"],
  status: ["حالة الطالب", "الحالة", "status"],
  guardian: ["ولي الأمر", "اسم ولي الأمر", "ولي الامر", "guardian", "guardian name"],
  phone: ["رقم الهاتف", "الهاتف", "الجوال", "phone", "mobile"],
  fatherName: ["اسم الأب", "اسم الاب", "father name", "father_name"],
  motherName: ["اسم الأم", "اسم الام", "mother name", "mother_name"],
  familyMembers: ["عدد أفراد الأسرة", "افراد الأسرة", "أفراد الأسرة", "family members", "family_members"],
  centerMembers: ["الملتزمون في المركز", "الملتزمون بالمركز", "center members", "center_members"],
  providerJob: ["عمل المعيل", "مهنة المعيل", "provider job", "provider_job"],
  education: ["الدراسة", "التحصيل الدراسي", "education"],
  birthPlace: ["بلد التولد", "مكان الميلاد", "birth place", "birth_place"],
  residence: ["السكن", "مكان السكن", "residence"],
  healthStatus: ["الوضع الصحي", "الحالة الصحية", "health status", "health_status"],
  currentMemorization: ["الحفظ الحالي", "current memorization", "current_memorization"],
  tajweed: ["التجويد", "tajweed"],
  previousCircle: ["الحلقة السابقة", "previous circle", "previous_circle"],
  previousMemorization: ["الحفظ السابق", "previous memorization", "previous_memorization"],
  previousStatus: ["الحالة السابقة", "previous status", "previous_status"],
  mushaf: ["المصحف", "mushaf"],
  nearbyHome: ["قرب المنزل", "قريب من المنزل", "nearby home", "nearby_home"],
  notes: ["ملاحظات", "ملاحظات الطالب", "notes", "student notes", "student_notes"]
};

const certificateSpreadsheetAliases = {
  studentName: ["اسم الطالب", "أسماء الطلاب", "اسماء الطلاب", "الطلاب", "الطالب", "الاسم الكامل", "الاسم", "student name", "student_name", "student", "name"],
<<<<<<< HEAD
=======
<<<<<<< HEAD
>>>>>>> 6837484f284c36471d54bae754a1cbe5751fd35f
  circleName: ["اسم الحلقة", "الحلقة", "circle name", "circle_name", "circle"],
  evaluationType: ["نوع التقييم", "نوع السبر", "الشهادة", "evaluation type", "evaluation_type"],
  partOrLevel: ["الجزء أو المستوى", "الجزء او المستوى", "الجزء", "المستوى", "part or level", "part_or_level"],
  result: ["النتيجة", "العلامة", "الدرجة", "النسبة", "result", "score", "mark"],
  rating: ["التقييم", "التقدير", "rating", "grade"],
  levelNumber: ["رقم المستوى", "مستوى الشهادة", "level number", "level_number"]
<<<<<<< HEAD
=======
=======
  studentId: ["رقم الطالب", "معرف الطالب", "student id", "student_id"],
  gradeId: ["رقم التقييم", "معرف التقييم", "رقم السجل", "grade id", "grade_id"],
  circleId: ["رقم الحلقة", "معرف الحلقة", "circle id", "circle_id"],
  circleName: ["اسم الحلقة", "الحلقة", "circle name", "circle_name", "circle"],
  evaluationType: ["نوع التقييم", "نوع السبر", "الشهادة", "evaluation type", "evaluation_type"],
  partOrLevel: ["الجزء أو المستوى", "الجزء او المستوى", "الجزء", "المستوى", "part or level", "part_or_level"]
>>>>>>> 32a90c695082e6e8a53f67b6854a060db8d19c5c
>>>>>>> 6837484f284c36471d54bae754a1cbe5751fd35f
};

function toLatinDigits(value) {
  return String(value ?? "")
    .replace(/[٠-٩]/g, (digit) => String("٠١٢٣٤٥٦٧٨٩".indexOf(digit)))
    .replace(/[۰-۹]/g, (digit) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(digit)));
}

function normalizeLookupValue(value) {
  return toLatinDigits(value)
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

function spreadsheetHasValue(value) {
  return value !== null && value !== undefined && String(value).trim() !== "";
}

function spreadsheetCellText(value) {
  return String(value ?? "").replace(/\s+/g, " ").trim();
}

function setSpreadsheetStatus(element, message, kind = "") {
  if (!element) return;
  element.textContent = message;
  element.classList.toggle("success", kind === "success");
  element.classList.toggle("error", kind === "error");
}

function spreadsheetErrorText(error) {
  const details = Array.isArray(error?.details) ? error.details : [];
  if (!details.length) return error?.message || "تعذر قراءة ملف Excel";
  const visible = details.slice(0, 5).join(" — ");
  const remaining = details.length > 5 ? ` — وهناك ${details.length - 5} أخطاء أخرى.` : "";
  return `${error.message}: ${visible}${remaining}`;
}

async function readSpreadsheetMatrix(file) {
  if (!file) throw new Error("اختر ملف Excel أولاً");
  if (!window.XLSX) throw new Error("تعذر تحميل مكوّن قراءة Excel؛ أعد تحميل الصفحة ثم حاول مجددًا");
  const validExtension = /\.(xlsx|xls|csv)$/i.test(file.name || "");
  const validType = /excel|spreadsheet|csv/i.test(file.type || "");
  if (!validExtension && !validType) throw new Error("الملف يجب أن يكون بصيغة XLSX أو XLS أو CSV");
  if (!file.size) throw new Error("ملف Excel فارغ");
  if (file.size > spreadsheetFileMaxBytes) throw new Error("حجم ملف Excel يتجاوز 10 ميغابايت");

  let workbook;
  try {
    workbook = window.XLSX.read(await file.arrayBuffer(), { type: "array", cellDates: false });
  } catch {
    throw new Error("تعذر فتح ملف Excel؛ تأكد أنه غير تالف وغير محمي بكلمة مرور");
  }
  const firstSheetName = workbook.SheetNames?.[0];
  if (!firstSheetName) throw new Error("لا توجد أوراق داخل ملف Excel");
  const matrix = window.XLSX.utils.sheet_to_json(workbook.Sheets[firstSheetName], {
    header: 1,
    defval: "",
    raw: false,
    blankrows: false
  }).filter((row) => Array.isArray(row) && row.some(spreadsheetHasValue));
  if (!matrix.length) throw new Error("ورقة Excel الأولى لا تحتوي على بيانات");
  if (matrix.length > spreadsheetRowLimit + 1) throw new Error(`الحد الأقصى للاستيراد في المرة الواحدة هو ${spreadsheetRowLimit} طالبًا`);
  return matrix;
}

function spreadsheetRecords(matrix, aliases, { requiredFields = [], allowFirstColumnList = false, listField = "" } = {}) {
  const aliasLookup = new Map();
  Object.entries(aliases).forEach(([field, fieldAliases]) => {
    fieldAliases.forEach((alias) => aliasLookup.set(normalizeLookupValue(alias), field));
  });

  const header = matrix[0] || [];
  const headerFields = header.map((value) => aliasLookup.get(normalizeLookupValue(value)) || "");
  const recognizedFields = new Set(headerFields.filter(Boolean));
  if (!recognizedFields.size) {
    if (!allowFirstColumnList || !listField) throw new Error("لم يُعثر على عناوين أعمدة معروفة في الصف الأول");
    const listRecords = matrix
      .map((row, index) => ({ __rowNumber: index + 1, [listField]: row[0] }))
      .filter((row) => spreadsheetHasValue(row[listField]));
    if (!listRecords.length) throw new Error("لا توجد أسماء طلاب في العمود الأول");
    if (listRecords.length > spreadsheetRowLimit) throw new Error(`الحد الأقصى في المرة الواحدة هو ${spreadsheetRowLimit} طالبًا`);
    return listRecords;
  }

  const missingHeaders = requiredFields.filter((field) => !recognizedFields.has(field));
<<<<<<< HEAD
=======
<<<<<<< HEAD
>>>>>>> 6837484f284c36471d54bae754a1cbe5751fd35f
  if (missingHeaders.length) {
    const fieldLabels = {
      name: "اسم الطالب",
      studentName: "اسم الطالب",
      evaluationType: "نوع التقييم",
      partOrLevel: "الجزء أو المستوى",
      result: "النتيجة"
    };
    throw new Error(`الأعمدة المطلوبة المفقودة: ${missingHeaders.map((field) => `«${fieldLabels[field] || field}»`).join("، ")}`);
  }
<<<<<<< HEAD
=======
=======
  if (missingHeaders.length) throw new Error("يجب أن يحتوي الصف الأول على عمود «اسم الطالب»");
>>>>>>> 32a90c695082e6e8a53f67b6854a060db8d19c5c
>>>>>>> 6837484f284c36471d54bae754a1cbe5751fd35f

  const records = matrix.slice(1).map((row, index) => {
    const record = { __rowNumber: index + 2 };
    headerFields.forEach((field, columnIndex) => {
      if (!field || !spreadsheetHasValue(row[columnIndex]) || spreadsheetHasValue(record[field])) return;
      record[field] = row[columnIndex];
    });
    return record;
  }).filter((record) => Object.keys(record).some((key) => key !== "__rowNumber" && spreadsheetHasValue(record[key])));

  if (!records.length) throw new Error("لا توجد صفوف بيانات بعد صف العناوين");
  if (records.length > spreadsheetRowLimit) throw new Error(`الحد الأقصى في المرة الواحدة هو ${spreadsheetRowLimit} طالبًا`);
  return records;
}

function spreadsheetCircleId(record, defaultCircleId) {
  const directIdValue = spreadsheetHasValue(record.circleId) ? record.circleId : null;
  const circleValue = spreadsheetHasValue(record.circleName) ? record.circleName : null;
  if (directIdValue !== null) {
    const id = Number(toLatinDigits(directIdValue));
    const circle = state.circles.find((item) => Number(item.id) === id);
    return circle ? { id, usedDefault: false } : { error: `رقم الحلقة «${spreadsheetCellText(directIdValue)}» غير موجود` };
  }
  if (circleValue !== null) {
    const asId = Number(toLatinDigits(circleValue));
    const byId = Number.isInteger(asId) ? state.circles.find((item) => Number(item.id) === asId) : null;
    if (byId) return { id: Number(byId.id), usedDefault: false };
    const normalizedName = normalizeLookupValue(circleValue);
    const byName = state.circles.find((item) => normalizeLookupValue(item.name) === normalizedName);
    return byName
      ? { id: Number(byName.id), usedDefault: false }
      : { error: `الحلقة «${spreadsheetCellText(circleValue)}» غير موجودة` };
  }
  const fallback = state.circles.find((item) => Number(item.id) === Number(defaultCircleId));
  return fallback
    ? { id: Number(fallback.id), usedDefault: true }
    : { error: "لم تُحدد الحلقة في الملف ولا في نموذج الإضافة" };
}

function spreadsheetBirthYear(value) {
  if (!spreadsheetHasValue(value)) return null;
  const normalized = toLatinDigits(value).trim();
  const direct = Number(normalized);
  if (Number.isInteger(direct) && direct >= 1900 && direct <= 2200) return direct;
  const match = normalized.match(/(?:19|20|21)\d{2}/);
  if (match) return Number(match[0]);
  return NaN;
}

function parseStudentSpreadsheet(matrix) {
  const records = spreadsheetRecords(matrix, studentSpreadsheetAliases, { requiredFields: ["name"] });
  const defaultCircleId = Number(elements.studentCircleSelect?.value || 0);
  const textFields = [
    "level", "memorization", "status", "guardian", "phone", "fatherName", "motherName",
    "familyMembers", "centerMembers", "providerJob", "education", "birthPlace", "residence",
    "healthStatus", "currentMemorization", "tajweed", "previousCircle", "previousMemorization",
    "previousStatus", "mushaf", "nearbyHome", "notes"
  ];
  const students = [];
  const errors = [];
  let defaultCircleCount = 0;

  records.forEach((record) => {
    const rowLabel = `الصف ${record.__rowNumber}`;
    const name = spreadsheetCellText(record.name);
    if (name.length < 2 || name.length > 160) {
      errors.push(`${rowLabel}: اسم الطالب مفقود أو غير صالح`);
      return;
    }
    const circle = spreadsheetCircleId(record, defaultCircleId);
    if (circle.error) {
      errors.push(`${rowLabel}: ${circle.error}`);
      return;
    }
    const birthYear = spreadsheetBirthYear(record.birthYear);
    if (Number.isNaN(birthYear)) {
      errors.push(`${rowLabel}: سنة الميلاد غير صالحة`);
      return;
    }
    const payload = { name, circleId: circle.id, birthYear };
    textFields.forEach((field) => {
      if (spreadsheetHasValue(record[field])) payload[field] = spreadsheetCellText(record[field]);
    });
    if (circle.usedDefault) defaultCircleCount += 1;
    students.push(payload);
  });

  if (errors.length) {
    const error = new Error("لم تُضف أي بيانات لوجود أخطاء في الملف");
    error.details = errors;
    throw error;
  }
  if (!students.length) throw new Error("لا توجد بيانات طلاب صالحة للاستيراد");
  return { students, defaultCircleCount };
}

function parseCertificateSpreadsheet(matrix) {
<<<<<<< HEAD
=======
<<<<<<< HEAD
>>>>>>> 6837484f284c36471d54bae754a1cbe5751fd35f
  const records = spreadsheetRecords(matrix, certificateSpreadsheetAliases, {
    requiredFields: ["studentName", "evaluationType", "partOrLevel", "result"]
  });
  const grades = [];
  const errors = [];

  records.forEach((record) => {
    const rowLabel = `الصف ${record.__rowNumber}`;
    const studentName = spreadsheetCellText(record.studentName);
    const evaluationType = spreadsheetCellText(record.evaluationType);
    const partOrLevel = spreadsheetCellText(record.partOrLevel);
    const result = Number(toLatinDigits(record.result).replace("٫", ".").replace(",", ".").replace(/%/g, "").trim());
    const levelNumber = spreadsheetHasValue(record.levelNumber)
      ? Number(toLatinDigits(record.levelNumber).trim())
      : null;

    if (studentName.length < 2 || studentName.length > 160) errors.push(`${rowLabel}: اسم الطالب مفقود أو غير صالح`);
    if (!["سبر مستوى", "سبر إداري"].includes(evaluationType)) errors.push(`${rowLabel}: نوع التقييم يجب أن يكون «سبر مستوى» أو «سبر إداري»`);
    if (!partOrLevel) errors.push(`${rowLabel}: الجزء أو المستوى مفقود`);
    if (!Number.isFinite(result) || result < 0 || result > 100) errors.push(`${rowLabel}: النتيجة يجب أن تكون رقمًا من 0 إلى 100`);
    if (levelNumber !== null && (!Number.isInteger(levelNumber) || levelNumber < 1 || levelNumber > 100)) {
      errors.push(`${rowLabel}: رقم المستوى غير صالح`);
    }
    if (errors.some((message) => message.startsWith(`${rowLabel}:`))) {
      return;
    }

    grades.push({
      student_name: studentName,
      evaluation_type: evaluationType,
      part_or_level: partOrLevel,
      result,
      rating: spreadsheetHasValue(record.rating) ? spreadsheetCellText(record.rating) : automaticProbeRating(result),
      circle_name: spreadsheetCellText(record.circleName),
      level_number: levelNumber
    });
  });

  if (errors.length) {
    const error = new Error("لم تُصدَّر أي شهادة لوجود أخطاء في ملف التقييمات");
    error.details = errors;
    throw error;
  }
  if (!grades.length) throw new Error("لا توجد تقييمات صالحة في الملف");
  return grades;
<<<<<<< HEAD
=======
=======
  return spreadsheetRecords(matrix, certificateSpreadsheetAliases, {
    allowFirstColumnList: true,
    listField: "studentName"
  });
}

function newestGradeFirst(left, right) {
  const leftTime = Date.parse(left.assessment_date || left.created_at || "") || 0;
  const rightTime = Date.parse(right.assessment_date || right.created_at || "") || 0;
  return (rightTime - leftTime) || (Number(right.id) - Number(left.id));
}

function resolveCertificateGrades(records) {
  const matches = [];
  const issues = [];
  const selectedIds = new Set();
  let duplicateCount = 0;

  records.forEach((record) => {
    const rowLabel = `الصف ${record.__rowNumber}`;
    let candidates = [...state.grades];
    if (spreadsheetHasValue(record.gradeId)) {
      const gradeId = Number(toLatinDigits(record.gradeId));
      if (!Number.isInteger(gradeId)) {
        issues.push(`${rowLabel}: رقم التقييم غير صالح`);
        return;
      }
      candidates = candidates.filter((grade) => Number(grade.id) === gradeId);
    } else if (spreadsheetHasValue(record.studentId)) {
      const studentId = Number(toLatinDigits(record.studentId));
      if (!Number.isInteger(studentId)) {
        issues.push(`${rowLabel}: رقم الطالب غير صالح`);
        return;
      }
      candidates = candidates.filter((grade) => Number(grade.student_id) === studentId);
    } else {
      const studentName = spreadsheetCellText(record.studentName);
      if (!studentName) {
        issues.push(`${rowLabel}: اسم الطالب مفقود`);
        return;
      }
      const normalizedName = normalizeLookupValue(studentName);
      candidates = candidates.filter((grade) => normalizeLookupValue(grade.student_name) === normalizedName);
    }

    if (spreadsheetHasValue(record.circleId)) {
      const circleId = Number(toLatinDigits(record.circleId));
      candidates = Number.isInteger(circleId)
        ? candidates.filter((grade) => Number(grade.circle_id) === circleId)
        : [];
    } else if (spreadsheetHasValue(record.circleName)) {
      const normalizedCircle = normalizeLookupValue(record.circleName);
      candidates = candidates.filter((grade) => normalizeLookupValue(grade.circle_name) === normalizedCircle);
    }
    if (spreadsheetHasValue(record.evaluationType)) {
      const requestedType = normalizeLookupValue(record.evaluationType);
      candidates = candidates.filter((grade) => {
        const actualType = normalizeLookupValue(grade.evaluation_type);
        return actualType === requestedType || actualType.includes(requestedType) || requestedType.includes(actualType);
      });
    }
    if (spreadsheetHasValue(record.partOrLevel)) {
      const requestedPart = normalizeLookupValue(record.partOrLevel);
      candidates = candidates.filter((grade) => normalizeLookupValue(grade.part_or_level) === requestedPart);
    }

    if (!candidates.length) {
      const label = spreadsheetCellText(record.studentName || record.studentId || record.gradeId || "السجل");
      issues.push(`${rowLabel}: لا يوجد تقييم مطابق للطالب «${label}»`);
      return;
    }
    const distinctStudents = new Set(candidates.map((grade) => Number(grade.student_id)));
    if (!spreadsheetHasValue(record.gradeId) && !spreadsheetHasValue(record.studentId) && distinctStudents.size > 1) {
      issues.push(`${rowLabel}: الاسم مكرر لأكثر من طالب؛ أضف الحلقة أو رقم الطالب`);
      return;
    }
    const grade = candidates.sort(newestGradeFirst)[0];
    if (selectedIds.has(Number(grade.id))) {
      duplicateCount += 1;
      return;
    }
    selectedIds.add(Number(grade.id));
    matches.push(grade);
  });

  return { matches, issues, duplicateCount };
>>>>>>> 32a90c695082e6e8a53f67b6854a060db8d19c5c
>>>>>>> 6837484f284c36471d54bae754a1cbe5751fd35f
}

function validatePdfFile(file) {
  if (!file) throw new Error("اختر ملف PDF للكتاب.");
  const isPdf = file.type === "application/pdf" || /\.pdf$/i.test(file.name || "");
  if (!isPdf) throw new Error("يجب اختيار ملف بصيغة PDF فقط.");
  if (file.size <= 0) throw new Error("ملف PDF فارغ.");
  if (file.size > 50 * 1024 * 1024) throw new Error("حجم ملف PDF يتجاوز 50 ميغابايت في الخطة المجانية.");
}

async function uploadBookPdf(bookId, file) {
  validatePdfFile(file);
  return window.centerCloud.uploadBookPdf(bookId, file);
}

function formatFileSize(bytes) {
  const value = Number(bytes) || 0;
  if (!value) return "";
  if (value < 1024 * 1024) return `${Math.max(1, Math.round(value / 1024))} كيلوبايت`;
  return `${(value / (1024 * 1024)).toFixed(value >= 10 * 1024 * 1024 ? 0 : 1)} ميغابايت`;
}

function animateValue(element, target) {
  if (!element) {
    return;
  }
  const finalValue = Number(target) || 0;
  const startValue = Number(element.dataset.value || 0);
  const startTime = performance.now();
  const duration = 700;

  function tick(now) {
    const progress = Math.min((now - startTime) / duration, 1);
    const current = Math.round(startValue + (finalValue - startValue) * progress);
    element.textContent = String(current);
    if (progress < 1) {
      requestAnimationFrame(tick);
    } else {
      element.dataset.value = String(finalValue);
    }
  }

  requestAnimationFrame(tick);
}

function formatDate(value) {
  if (!value) {
    return "";
  }
  return new Intl.DateTimeFormat("ar", {
    year: "numeric",
    month: "long",
    day: "numeric"
  }).format(new Date(value));
}

function averageGrade(grade) {
  if (grade.result !== null && grade.result !== undefined && grade.result !== "") return Number(grade.result);
  return Math.round((Number(grade.memorization || 0) + Number(grade.recitation || 0) + Number(grade.behavior || 0)) / 3);
}

function automaticProbeRating(result) {
  const score = Number(result);
  if (!Number.isFinite(score)) return "";
  if (score > 98) return "ممتاز";
  if (score > 95) return "جيد جدًا";
  if (score > 92) return "جيد";
  if (score >= 90) return "مقبول";
  return "";
}

function selectedGradeStudentName() {
  const studentId = Number(elements.studentSelect?.value || 0);
  const stateName = state.students.find((student) => Number(student.id) === studentId)?.name;
  if (stateName) return String(stateName).trim();

  const selectedOption = elements.studentSelect?.selectedOptions?.[0];
  const optionText = String(selectedOption?.textContent || "").trim();
  return selectedOption?.value ? optionText : "";
}

function selectedProbePartOrLevel() {
  const mode = elements.evaluationTypeSelect?.value || "سبر مستوى";
  return mode === "سبر إداري"
    ? String(elements.administrativePartSelect?.value || "").trim()
    : String(elements.partOrLevelInput?.value || "").trim();
}

function partNameForMessage(value) {
  return String(value || "").replace(/^الجزء\s+/, "").trim();
}

function buildAutomaticProbeMessage() {
  const mode = elements.evaluationTypeSelect?.value || "سبر مستوى";
  if (!['سبر مستوى', 'سبر إداري'].includes(mode)) return "";

  const studentName = selectedGradeStudentName();
  const partOrLevel = selectedProbePartOrLevel();
  const result = String(elements.gradeResultInput?.value || "").trim();
  const rating = automaticProbeRating(result);
  if (!studentName || !partOrLevel || !result || !rating) return "";

  const probeDescription = mode === "سبر إداري"
    ? `السبر الإداري للجزء *${partNameForMessage(partOrLevel)}*`
    : `سبر المستوى *${partOrLevel}*`;

  return `أتم الطالب *${studentName}* ${probeDescription}
وذلك بتقييم *${rating}* وبنتيجة *${result}* فتح الله عليه وأتم عليه حفظ كتابه 🌸🌸

اللهم بارك به وبوالديه وبمعلمه 🌹🌹`;
}

function syncAutomaticGradeFields() {
  const mode = elements.evaluationTypeSelect?.value || "سبر مستوى";
  const isFormalProbe = mode === "سبر مستوى" || mode === "سبر إداري";
  if (elements.gradeRatingInput) {
    elements.gradeRatingInput.value = isFormalProbe ? automaticProbeRating(elements.gradeResultInput?.value) : "";
  }
  if (elements.gradeMessageInput) {
    elements.gradeMessageInput.value = isFormalProbe ? buildAutomaticProbeMessage() : "";
  }
}

const certificateImageCache = new Map();
const certificateLogoPath = window.centerCloud.assetUrl("assets/images/logo.jpg");
const certificateFontStacks = {
  body: "'Certificate Sudan', 'Hacen Sudan', 'Hacen Sudan Bd', 'Traditional Arabic', 'Arabic Typesetting', 'Sakkal Majalla', 'Simplified Arabic', 'Amiri', serif",
  // القالب الأصلي يستخدم أرقامًا نسخية رفيعة، وليس أرقام Boahmed الهندسية.
  date: "'Certificate Date Classic', 'Traditional Arabic', 'Sakkal Majalla', 'Arabic Typesetting', 'Amiri', 'Noto Naskh Arabic', serif"
};

async function prepareCertificateFonts() {
  if (!document.fonts) return;
  await document.fonts.ready;
  if (typeof document.fonts.load !== "function") return;
  await Promise.allSettled([
    document.fonts.load('400 88px "Certificate Sudan"', "أبو عبيدة بن الجراح"),
    document.fonts.load('700 88px "Certificate Sudan"', "عبد الكريم صوان"),
    document.fonts.load('400 88px "Certificate Date Classic"', "١٤٤٨/٢/١٧")
  ]);
}

function canvasFontAppearsAvailable(fontFamily) {
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");
  if (!ctx) return false;
  const sample = "mmmmmmmmWWWW عبد الكريم ١٢٣٤٥";
  return ["monospace", "serif"].some((baseline) => {
    ctx.font = `72px ${baseline}`;
    const baselineWidth = ctx.measureText(sample).width;
    ctx.font = `72px "${fontFamily}", ${baseline}`;
    const candidateWidth = ctx.measureText(sample).width;
    return Math.abs(candidateWidth - baselineWidth) > 0.5;
  });
}

async function updateCertificateFontStatus() {
  if (!elements.certificateFontStatus) return;
  await prepareCertificateFonts();
  const exactBodyNames = [
    "Certificate Sudan", "Hacen Sudan", "Hacen Sudan Bd", "Hacen Sudan Bold",
    "Hacen Sudan Regular", "Hacen Sudan Lt", "خط السودان"
  ];
  const exactDateNames = [
    "Certificate Date Classic", "Traditional Arabic", "Sakkal Majalla",
    "Arabic Typesetting", "Amiri", "Noto Naskh Arabic"
  ];
  const hasExactBody = exactBodyNames.some(canvasFontAppearsAvailable);
  const hasExactDate = exactDateNames.some(canvasFontAppearsAvailable);
  elements.certificateFontStatus.classList.toggle("ready", hasExactBody && hasExactDate);
  elements.certificateFontStatus.classList.toggle("fallback", !(hasExactBody && hasExactDate));
  elements.certificateFontStatus.textContent = hasExactBody && hasExactDate
    ? "خطا الشهادة والتاريخ الأصليان جاهزان للتصدير."
    : hasExactBody
      ? "خط الشهادة الأصلي جاهز، وسيُستخدم خط نسخي عربي للتاريخ."
      : "خط السودان غير مثبت؛ سيُستخدم خط عربي تقليدي قريب. ثبّت خط السودان للحصول على تطابق حرفي.";
}
const certificateTemplateConfig = {
  general: {
    background: window.centerCloud.assetUrl("assets/certificates/certificate-general-template.png"),
    width: 3508,
    height: 2480
  },
  level: {
    background: window.centerCloud.assetUrl("assets/certificates/certificate-level-template.png"),
    width: 3508,
    height: 2480
  }
};

function filteredGrades() {
  return state.grades.filter((grade) => {
    const nameMatch = (grade.student_name || "").includes(uiState.gradeSearch.trim());
    const circleMatch = !uiState.gradeCircle || Number(grade.circle_id) === Number(uiState.gradeCircle);
    const typeMatch = !uiState.gradeType || String(grade.evaluation_type || "") === uiState.gradeType;
    const certificateStatus = String(grade.certificate_status || "").trim();
    const certificateMatch = !uiState.gradeCertificate
      || (uiState.gradeCertificate === "pending" && !certificateStatus)
      || (uiState.gradeCertificate === "exported" && Boolean(certificateStatus));
    return nameMatch && circleMatch && typeMatch && certificateMatch;
  });
}

function normalizeCertificateSelection() {
  const availableIds = new Set(filteredGrades().map((grade) => Number(grade.id)));
  uiState.selectedGradeIds = new Set([...uiState.selectedGradeIds].filter((id) => availableIds.has(Number(id))));
}

function updateCertificateSelectionMeta() {
  if (!elements.selectedGradesCount) {
    return;
  }
  const count = uiState.selectedGradeIds.size;
  elements.selectedGradesCount.textContent = count ? `تم تحديد ${count} شهادة للتصدير.` : "لم يتم تحديد شهادات بعد.";
}

function toggleGradeSelection(gradeId, isSelected) {
  const id = Number(gradeId);
  if (isSelected) uiState.selectedGradeIds.add(id);
  else uiState.selectedGradeIds.delete(id);
  updateCertificateSelectionMeta();
}

function clearSelectedGrades() {
  uiState.selectedGradeIds.clear();
  updateCertificateSelectionMeta();
}

function selectAllVisibleGrades() {
  filteredGrades().forEach((grade) => uiState.selectedGradeIds.add(Number(grade.id)));
  renderGrades();
}

function certificateTemplateKeyForGrade(grade) {
  const chosen = elements.certificateTemplateSelect?.value || "auto";
  if (chosen === "general" || chosen === "level") {
    return chosen;
  }
  return String(grade.evaluation_type || "").includes("سبر مستوى") ? "level" : "general";
}

function toArabicDigits(value) {
  return String(value ?? "").replace(/\d/g, (digit) => "٠١٢٣٤٥٦٧٨٩"[Number(digit)] || digit);
}

function normalizeCertificateDateParts(value) {
  const normalized = String(value || "")
    .replace(/[٠-٩]/g, (digit) => String("٠١٢٣٤٥٦٧٨٩".indexOf(digit)))
    .replace(/[.\-]/g, "/")
    .replace(/\s+/g, "")
    .replace(/\/+/g, "/")
    .replace(/^\/|\/$/g, "");
  const parts = normalized.split("/").filter(Boolean).map((part) => Number(part));
  if (parts.length !== 3 || parts.some((part) => !Number.isFinite(part))) return "";
  return parts.map((part) => String(part)).join("/");
}

function gregorianToArabicDate(value) {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    const normalized = normalizeCertificateDateParts(value);
    return normalized ? toArabicDigits(normalized) : toArabicDigits(String(value));
  }
  return toArabicDigits(`${date.getFullYear()}/${date.getMonth() + 1}/${date.getDate()}`);
}

function gregorianToHijriArabicDate(value) {
  if (!value) return "";
  const date = value instanceof Date ? new Date(value.getTime()) : new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  try {
    const formatter = new Intl.DateTimeFormat("en-US-u-ca-islamic-umalqura-nu-latn", {
      year: "numeric",
      month: "numeric",
      day: "numeric"
    });
    const dateParts = formatter.formatToParts(date);
    const year = dateParts.find((part) => part.type === "year")?.value;
    const month = dateParts.find((part) => part.type === "month")?.value;
    const day = dateParts.find((part) => part.type === "day")?.value;
    if (year && month && day) return toArabicDigits(`${Number(year)}/${Number(month)}/${Number(day)}`);
  } catch (_error) {
    // ينتقل إلى القيمة الفارغة عند عدم دعم تقويم أم القرى في المتصفح.
  }
  return "";
}

function certificateDatesForExport(exportedAt = new Date()) {
  const date = exportedAt instanceof Date ? new Date(exportedAt.getTime()) : new Date(exportedAt);
  const safeDate = Number.isNaN(date.getTime()) ? new Date() : date;
  return {
    gregorian: toArabicDigits(`${safeDate.getFullYear()}/${safeDate.getMonth() + 1}/${safeDate.getDate()}`),
    hijri: gregorianToHijriArabicDate(safeDate)
  };
}

function hijriDateForCertificate(grade) {
  const stored = normalizeCertificateDateParts(grade?.hijri_date);
  if (stored) return toArabicDigits(stored);
  return gregorianToHijriArabicDate(grade?.assessment_date || grade?.created_at);
}

function circleNameForGrade(grade) {
  return grade.circle_name || state.students.find((student) => Number(student.id) === Number(grade.student_id))?.circle_name || "";
}

function studentLevelForGrade(grade) {
  const student = state.students.find((item) => Number(item.id) === Number(grade.student_id));
  return grade.part_or_level || student?.level || student?.memorization || student?.current_memorization || "غير محدد";
}

function generalCertificatePartLabel(grade) {
  const value = String(studentLevelForGrade(grade) || "").trim();
  return value.replace(/^الجزء\s+/u, "").trim();
}

function ratingForGrade(grade) {
  return grade.rating || (averageGrade(grade) >= 90 ? "ممتاز" : averageGrade(grade) >= 80 ? "جيد جدًا" : averageGrade(grade) >= 70 ? "جيد" : averageGrade(grade) >= 60 ? "مقبول" : "يحتاج متابعة");
}

function sanitizeFilename(value) {
  return String(value || "certificate").replace(/[\/:*?"<>|]+/g, "-").replace(/\s+/g, " ").trim();
}

function loadCertificateImage(src) {
  if (!certificateImageCache.has(src)) {
    certificateImageCache.set(src, new Promise((resolve, reject) => {
      const image = new Image();
      image.onload = () => resolve(image);
      image.onerror = () => reject(new Error("تعذر تحميل قالب الشهادة"));
      image.src = src;
    }));
  }
  return certificateImageCache.get(src);
}

function fillRect(ctx, x, y, width, height, color = "rgba(241, 241, 241, 0.96)") {
  ctx.save();
  ctx.fillStyle = color;
  ctx.fillRect(x, y, width, height);
  ctx.restore();
}

function fillRoundRect(ctx, x, y, width, height, radius = 18, color = "rgba(241, 241, 241, 0.96)") {
  ctx.save();
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + width, y, x + width, y + height, radius);
  ctx.arcTo(x + width, y + height, x, y + height, radius);
  ctx.arcTo(x, y + height, x, y, radius);
  ctx.arcTo(x, y, x + width, y, radius);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawTextBlock(ctx, text, options = {}) {
  const {
    x = 0,
    y = 0,
    font = "700 48px Tajawal, sans-serif",
    color = "#0d2f6f",
    align = "right",
    baseline = "alphabetic",
    maxWidth = undefined,
    direction = "rtl"
  } = options;
  ctx.save();
  ctx.direction = direction;
  ctx.textAlign = align;
  ctx.textBaseline = baseline;
  ctx.font = font;
  ctx.fillStyle = color;
  ctx.fillText(String(text || ""), x, y, maxWidth);
  ctx.restore();
}

function drawFittedTextBlock(ctx, text, options = {}) {
  const {
    x = 0,
    y = 0,
    maxWidth = 500,
    startSize = 60,
    minSize = 34,
    weight = 700,
    family = certificateFontStacks.body,
    color = "#0d2f6f",
    align = "right",
    baseline = "alphabetic",
    direction = "rtl"
  } = options;
  const value = String(text || "");
  let size = startSize;
  ctx.save();
  ctx.direction = direction;
  ctx.textAlign = align;
  ctx.textBaseline = baseline;
  ctx.fillStyle = color;
  if ("fontKerning" in ctx) ctx.fontKerning = "normal";
  if ("textRendering" in ctx) ctx.textRendering = "optimizeLegibility";
  while (size > minSize) {
    ctx.font = `${weight} ${size}px ${family}`;
    if (ctx.measureText(value).width <= maxWidth) break;
    size -= 2;
  }
  ctx.font = `${weight} ${size}px ${family}`;
  ctx.fillText(value, x, y);
  ctx.restore();
}

function drawHorizontallyFittedTextBlock(ctx, text, options = {}) {
  const {
    x = 0,
    y = 0,
    maxWidth = 500,
    size = 60,
    minSize = 48,
    minScaleX = 0.72,
    weight = 700,
    family = certificateFontStacks.body,
    color = "#0d2f6f",
    align = "right",
    baseline = "alphabetic",
    direction = "rtl"
  } = options;
  const value = String(text || "");
  if (!value) return;

  let currentSize = size;
  let measuredWidth = 0;
  ctx.save();
  ctx.direction = direction;
  ctx.textAlign = align;
  ctx.textBaseline = baseline;
  ctx.fillStyle = color;
  if ("fontKerning" in ctx) ctx.fontKerning = "normal";
  if ("textRendering" in ctx) ctx.textRendering = "optimizeLegibility";

  while (currentSize > minSize) {
    ctx.font = `${weight} ${currentSize}px ${family}`;
    measuredWidth = ctx.measureText(value).width;
    if (measuredWidth * minScaleX <= maxWidth) break;
    currentSize -= 2;
  }
  ctx.font = `${weight} ${currentSize}px ${family}`;
  measuredWidth = ctx.measureText(value).width || 1;
  const scaleX = Math.min(1, maxWidth / measuredWidth);

  // يحافظ على ارتفاع النص ومحاذاته الأصلية، ويضغط العرض فقط عند النص الطويل.
  ctx.translate(x, y);
  ctx.scale(scaleX, 1);
  ctx.fillText(value, 0, 0);
  ctx.restore();
}

function drawRightAnchoredFittedTextBlock(ctx, text, options = {}) {
  const {
    rightX = 0,
    y = 0,
    maxWidth = 500,
    size = 60,
    minSize = 48,
    minScaleX = 0.72,
    weight = 700,
    family = certificateFontStacks.body,
    color = "#0d2f6f",
    baseline = "alphabetic",
    direction = "rtl"
  } = options;
  const value = String(text || "");
  if (!value) return;

  let currentSize = size;
  let measuredWidth = 0;
  ctx.save();
  ctx.direction = direction;
  ctx.textAlign = "right";
  ctx.textBaseline = baseline;
  ctx.fillStyle = color;
  if ("fontKerning" in ctx) ctx.fontKerning = "normal";
  if ("textRendering" in ctx) ctx.textRendering = "optimizeLegibility";

  while (currentSize > minSize) {
    ctx.font = `${weight} ${currentSize}px ${family}`;
    measuredWidth = ctx.measureText(value).width;
    if (measuredWidth * minScaleX <= maxWidth) break;
    currentSize -= 2;
  }
  ctx.font = `${weight} ${currentSize}px ${family}`;
  measuredWidth = ctx.measureText(value).width || 1;
  const scaleX = Math.min(1, maxWidth / measuredWidth);

  // يثبّت نهاية الاسم قرب النقطتين، ويترك العرض يتمدّد إلى اليسار فقط.
  ctx.translate(rightX, y);
  ctx.scale(scaleX, 1);
  ctx.fillText(value, 0, 0);
  ctx.restore();
}

function drawSpacedText(ctx, text, options = {}) {
  const {
    rightX = 0,
    y = 0,
    font = "700 100px 'Boahmed AlHarf', 'Abo Ahmed Alharf', 'ArbFONTS-boahmed-alharf-bold', 'Amiri', serif",
    color = "#000080",
    letterSpacing = 22,
    baseline = "alphabetic"
  } = options;
  const characters = Array.from(String(text || ""));
  if (!characters.length) return;

  ctx.save();
  ctx.direction = "ltr";
  ctx.textAlign = "left";
  ctx.textBaseline = baseline;
  ctx.font = font;
  ctx.fillStyle = color;

  const widths = characters.map((character) => ctx.measureText(character).width);
  const totalWidth = widths.reduce((sum, width) => sum + width, 0) + Math.max(0, characters.length - 1) * letterSpacing;
  let cursor = rightX - totalWidth;
  characters.forEach((character, index) => {
    ctx.fillText(character, cursor, y);
    cursor += widths[index] + letterSpacing;
  });
  ctx.restore();
}

function drawSegmentsRTL(ctx, xRight, y, segments, options = {}) {
  const { gap = 16, font = "700 44px 'Hacen Sudan', 'خط السودان', Tajawal, Arial, sans-serif", baseline = "alphabetic" } = options;
  let cursor = xRight;
  ctx.save();
  ctx.direction = "rtl";
  ctx.textAlign = "right";
  ctx.textBaseline = baseline;
  segments.forEach((segment) => {
    ctx.font = segment.font || font;
    ctx.fillStyle = segment.color || "#111";
    const text = String(segment.text || "");
    const width = ctx.measureText(text).width;
    ctx.fillText(text, cursor, y);
    cursor -= width + (segment.gap ?? gap);
  });
  ctx.restore();
}

function drawGeneralCertificateSecondLine(ctx, options = {}) {
  const {
    part = "",
    circle = "",
    y = 1348,
    rightX = 3190,
    leftX = 245,
    family = certificateFontStacks.body,
    templateBlue = "#2f6fa1",
    darkBlue = "#12365f",
    red = "#bd0b13"
  } = options;

  const partText = String(part || "");
  const circleText = String(circle || "");
  const availableWidth = rightX - leftX;
  const partSize = 76; // يبقى ثابتًا حتى لأطول جزء.
  let staticSize = 82;
  let circleSize = 82;
  const beforePartGap = 82;
  const afterPartGap = 82;
  const beforeCircleGap = 58;

  const measure = (text, weight, size) => {
    ctx.font = `${weight} ${size}px ${family}`;
    return ctx.measureText(String(text || "")).width;
  };

  const totalWidth = () => (
    measure("قد أتم حفظ الجزء :", 400, staticSize)
    + beforePartGap
    + measure(partText, 700, partSize)
    + afterPartGap
    + measure("من كتاب الله ضمن حلقة", 400, staticSize)
    + beforeCircleGap
    + measure(circleText, 400, circleSize)
  );

  // نحافظ على حجم الجزء، ونقلّص اسم الحلقة فقط عند الحاجة القصوى.
  while (totalWidth() > availableWidth && circleSize > 52) circleSize -= 2;
  while (totalWidth() > availableWidth && staticSize > 74) staticSize -= 2;

  drawSegmentsRTL(ctx, rightX, y, [
    {
      text: "قد أتم حفظ الجزء :",
      color: templateBlue,
      font: `400 ${staticSize}px ${family}`,
      gap: beforePartGap
    },
    {
      text: partText,
      color: red,
      font: `700 ${partSize}px ${family}`,
      gap: afterPartGap
    },
    {
      text: "من كتاب الله ضمن حلقة",
      color: templateBlue,
      font: `400 ${staticSize}px ${family}`,
      gap: beforeCircleGap
    },
    {
      text: circleText,
      color: darkBlue,
      font: `400 ${circleSize}px ${family}`,
      gap: 0
    }
  ], { gap: 0 });
}

function canvasToBlob(canvas, type = "image/png", quality = 0.98) {
  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (blob) resolve(blob);
      else reject(new Error("تعذر إنشاء ملف الشهادة"));
    }, type, quality);
  });
}

function blobToUint8Array(blob) {
  return blob.arrayBuffer().then((buffer) => new Uint8Array(buffer));
}

const crcTable = (() => {
  const table = new Uint32Array(256);
  for (let n = 0; n < 256; n += 1) {
    let c = n;
    for (let k = 0; k < 8; k += 1) c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1);
    table[n] = c >>> 0;
  }
  return table;
})();

function crc32(data) {
  let crc = 0 ^ (-1);
  for (let i = 0; i < data.length; i += 1) crc = (crc >>> 8) ^ crcTable[(crc ^ data[i]) & 0xFF];
  return (crc ^ (-1)) >>> 0;
}

function concatUint8Arrays(parts) {
  const total = parts.reduce((sum, part) => sum + part.length, 0);
  const output = new Uint8Array(total);
  let offset = 0;
  parts.forEach((part) => {
    output.set(part, offset);
    offset += part.length;
  });
  return output;
}

function uint16LE(value) {
  return Uint8Array.from([value & 0xFF, (value >>> 8) & 0xFF]);
}

function uint32LE(value) {
  return Uint8Array.from([value & 0xFF, (value >>> 8) & 0xFF, (value >>> 16) & 0xFF, (value >>> 24) & 0xFF]);
}

async function createZip(files) {
  const encoder = new TextEncoder();
  const localParts = [];
  const centralParts = [];
  let offset = 0;

  for (const file of files) {
    const nameBytes = encoder.encode(file.name);
    const data = file.data instanceof Uint8Array ? file.data : new Uint8Array(file.data);
    const crc = crc32(data);

    // حقل Unicode Path القياسي (0x7075) يضمن قراءة الاسم العربي حتى في
    // برامج فك الضغط التي لا تعتمد على بت UTF-8 وحده، خصوصًا بعض إصدارات Windows.
    const unicodePathData = concatUint8Arrays([
      Uint8Array.from([1]),
      uint32LE(crc32(nameBytes)),
      nameBytes
    ]);
    const unicodePathExtra = concatUint8Arrays([
      uint16LE(0x7075),
      uint16LE(unicodePathData.length),
      unicodePathData
    ]);

    const localHeader = concatUint8Arrays([
      Uint8Array.from([0x50, 0x4B, 0x03, 0x04]),
      // البت 11 يعلن أن اسم الملف مكتوب بترميز UTF-8.
      uint16LE(20), uint16LE(0x0800), uint16LE(0), uint16LE(0), uint16LE(0),
      uint32LE(crc), uint32LE(data.length), uint32LE(data.length), uint16LE(nameBytes.length), uint16LE(unicodePathExtra.length),
      nameBytes, unicodePathExtra, data
    ]);
    localParts.push(localHeader);

    const centralHeader = concatUint8Arrays([
      Uint8Array.from([0x50, 0x4B, 0x01, 0x02]),
      uint16LE(20), uint16LE(20), uint16LE(0x0800), uint16LE(0), uint16LE(0), uint16LE(0),
      uint32LE(crc), uint32LE(data.length), uint32LE(data.length), uint16LE(nameBytes.length), uint16LE(unicodePathExtra.length), uint16LE(0), uint16LE(0), uint16LE(0), uint32LE(0), uint32LE(offset), nameBytes, unicodePathExtra
    ]);
    centralParts.push(centralHeader);
    offset += localHeader.length;
  }

  const centralDirectory = concatUint8Arrays(centralParts);
  const localDirectory = concatUint8Arrays(localParts);
  const endRecord = concatUint8Arrays([
    Uint8Array.from([0x50, 0x4B, 0x05, 0x06]),
    uint16LE(0), uint16LE(0), uint16LE(files.length), uint16LE(files.length),
    uint32LE(centralDirectory.length), uint32LE(localDirectory.length), uint16LE(0)
  ]);

  return new Blob([localDirectory, centralDirectory, endRecord], { type: "application/zip" });
}

function downloadBlob(filename, blob) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1200);
}

function drawCertificateLevelLine(ctx, grade) {
  const levelLabel = grade.level_number ? `المستوى ${grade.level_number}` : "المستوى";
  const rangeLabel = studentLevelForGrade(grade);
  const circleLabel = circleNameForGrade(grade) || "غير محددة";
  drawSegmentsRTL(ctx, 3020, 1235, [
    { text: `قد أتم سبر ${levelLabel}:`, color: "#111111", font: "700 46px 'Sukar Black', 'خط سكر عريض', Tajawal, Arial, sans-serif" },
    { text: `(${rangeLabel})`, color: "#10999b", font: "800 48px 'Sukar Black', 'خط سكر عريض', Tajawal, Arial, sans-serif" },
    { text: "ضمن حلقة:", color: "#111111", font: "700 46px 'Sukar Black', 'خط سكر عريض', Tajawal, Arial, sans-serif" },
    { text: circleLabel, color: "#a71920", font: "800 46px 'Sukar Black', 'خط سكر عريض', Tajawal, Arial, sans-serif" }
  ], { gap: 13 });
}

async function renderCertificateCanvas(grade, exportedAt = new Date()) {
  const templateKey = certificateTemplateKeyForGrade(grade);
  const config = certificateTemplateConfig[templateKey];
  await prepareCertificateFonts();
  const [backgroundImage, logoImage] = await Promise.all([
    loadCertificateImage(config.background),
    loadCertificateImage(certificateLogoPath)
  ]);

  const canvas = document.createElement("canvas");
  canvas.width = config.width;
  canvas.height = config.height;
  const ctx = canvas.getContext("2d");
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(backgroundImage, 0, 0, config.width, config.height);

  const score = averageGrade(grade);
  const rating = ratingForGrade(grade);
  const studentName = grade.student_name || "";
  // تاريخ الشهادة هو تاريخ التصدير الفعلي، وليس تاريخ السجل المستورد؛
  // وهذا يمنع ظهور تواريخ مستقبلية أو غير صحيحة من ملفات Excel القديمة.
  const certificateDates = certificateDatesForExport(exportedAt);
  const gregorianDate = certificateDates.gregorian;
  const hijriDate = certificateDates.hijri;
  const partOrLevel = studentLevelForGrade(grade);
  const generalPartLabel = generalCertificatePartLabel(grade);
  const circleName = circleNameForGrade(grade);

  if (templateKey === "general") {
    const generalCertificateFont = certificateFontStacks.body;
    const certificateDateFont = certificateFontStacks.date;
    const certificateRed = "#bd0b13";
    const certificateDarkBlue = "#12365f";

    // الإحداثيات معايرة على القالب الأصلي بدقة 3508×2480.
    // استُبعدت خطوط الواجهة الحديثة من سلسلة البدائل حتى لا تتحول الشهادة إلى خط Sans.
    // يُثبَّت طرف الاسم الأيمن قريبًا من النقطتين، فيقترب الاسم الثنائي منها تلقائيًا،
    // بينما تتمدّد الأسماء الطويلة إلى اليسار فقط مع ضغط أفقي عند الحاجة.
    drawRightAnchoredFittedTextBlock(ctx, studentName, {
      rightX: 806, y: 1108, maxWidth: 650, size: 64, minSize: 56, minScaleX: 0.56,
      weight: 700, family: generalCertificateFont, color: certificateRed
    });

    // يُرسم السطر الثاني كاملًا بصورة ديناميكية بعد إزالة النص الثابت من القالب.
    // المسافات قبل اسم الجزء وبعده واسعة وثابتة، لذلك يبقى حجم الجزء ثابتًا
    // حتى في القيم الطويلة مثل «السابع والعشرون» دون تداخل مع النصوص المجاورة.
    drawGeneralCertificateSecondLine(ctx, {
      part: generalPartLabel,
      circle: circleName,
      family: generalCertificateFont,
      red: certificateRed,
      darkBlue: certificateDarkBlue
    });
    const scoreText = String(score);
    if (scoreText.length >= 3) {
      // المساحة الفعلية بين نهاية «وبتقدير:» وبداية «بنسبة:» تقع تقريبًا
      // بين x=1343 وx=1503. لذلك تُوسّط 100 داخلها مع هامش آمن من الجهتين.
      drawHorizontallyFittedTextBlock(ctx, scoreText, {
        x: 1423,
        y: 1545,
        maxWidth: 124,
        size: 78,
        minSize: 74,
        minScaleX: 0.84,
        weight: 700,
        family: generalCertificateFont,
        color: certificateRed,
        align: "center",
        direction: "ltr"
      });
    } else {
      drawFittedTextBlock(ctx, scoreText, {
        x: 1454,
        y: 1545,
        maxWidth: 150,
        startSize: 86,
        minSize: 48,
        weight: 700,
        family: generalCertificateFont,
        color: certificateRed,
        align: "right",
        direction: "ltr"
      });
    }
    drawFittedTextBlock(ctx, rating, {
      x: 882, y: 1545, maxWidth: 300, startSize: 84, minSize: 46,
      weight: 700, family: generalCertificateFont, color: certificateRed
    });
    drawSpacedText(ctx, hijriDate, {
      rightX: 2642, y: 2072,
      font: `700 82px ${certificateDateFont}`, color: "#071b70", letterSpacing: 18
    });
    drawSpacedText(ctx, gregorianDate, {
      rightX: 2648, y: 2245,
      font: `700 82px ${certificateDateFont}`, color: "#071b70", letterSpacing: 18
    });
  } else {
    ctx.save();
    ctx.beginPath();
    ctx.arc(800, 625, 190, 0, Math.PI * 2);
    ctx.closePath();
    ctx.clip();
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(610, 435, 380, 380);
    ctx.drawImage(logoImage, 640, 465, 320, 320);
    ctx.restore();

    drawFittedTextBlock(ctx, studentName, {
      x: 1006, y: 1068, maxWidth: 645, startSize: 64, minSize: 42,
      weight: 800, family: "'Sukar Black', 'خط سكر عريض', Tajawal, Arial, sans-serif", color: "#a71920"
    });
    drawCertificateLevelLine(ctx, grade);
    drawFittedTextBlock(ctx, String(score), {
      x: 1410, y: 1422, maxWidth: 110, startSize: 60, minSize: 44,
      weight: 800, family: "'Sukar Black', 'خط سكر عريض', Tajawal, Arial, sans-serif", color: "#a71920", direction: "ltr"
    });
    drawFittedTextBlock(ctx, rating, {
      x: 960, y: 1434, maxWidth: 300, startSize: 58, minSize: 40,
      weight: 800, family: "'Sukar Black', 'خط سكر عريض', Tajawal, Arial, sans-serif", color: "#a71920"
    });
    drawSpacedText(ctx, hijriDate, {
      rightX: 2140, y: 1918,
      font: `400 54px ${certificateDateFont}`, color: "#1178c8", letterSpacing: 12
    });
    drawSpacedText(ctx, gregorianDate, {
      rightX: 2130, y: 2095,
      font: `400 54px ${certificateDateFont}`, color: "#1178c8", letterSpacing: 12
    });
  }

  return canvas;
}

async function exportCertificateFiles(grades) {
  if (!Array.isArray(grades) || !grades.length) throw new Error("لا توجد شهادات صالحة للتصدير");
  const files = [];
  const filenameCounts = new Map();
  const exportedAt = new Date();
  for (const grade of grades) {
    const canvas = await renderCertificateCanvas(grade, exportedAt);
    const blob = await canvasToBlob(canvas);
    const baseName = `${sanitizeFilename(grade.student_name || "student")}-${sanitizeFilename(grade.evaluation_type || "certificate")}`;
    const occurrence = (filenameCounts.get(baseName) || 0) + 1;
    filenameCounts.set(baseName, occurrence);
    const filename = `${baseName}${occurrence > 1 ? `-${occurrence}` : ""}.png`;
    files.push({ name: filename, blob });
  }

  if (files.length === 1) {
    downloadBlob(files[0].name, files[0].blob);
  } else {
    const zipEntries = await Promise.all(files.map(async (file) => ({ name: file.name, data: await blobToUint8Array(file.blob) })));
    const zipBlob = await createZip(zipEntries);
    downloadBlob(`certificates-${new Date().toISOString().slice(0, 10)}.zip`, zipBlob);
  }

  return files.length;
}

async function exportSelectedCertificates() {
  if (state.session.role !== "admin") throw new Error("تصدير الشهادات متاح للمدير فقط");
  const selectedIds = [...uiState.selectedGradeIds];
  if (!selectedIds.length) {
    throw new Error("حدد الطلاب أو التقييمات المراد تصدير شهاداتها أولاً");
  }
  const selectedGrades = state.grades.filter((grade) => selectedIds.includes(Number(grade.id)));
  if (!selectedGrades.length) {
    throw new Error("تعذر العثور على السجلات المحددة");
  }

  const exportedCount = await exportCertificateFiles(selectedGrades);

  await Promise.all(selectedGrades.map((grade) => api(`/api/grades/${grade.id}/certificate`, {
    method: "PATCH",
    body: JSON.stringify({ status: "تم" })
  })));
  return exportedCount;
}

async function exportCertificatesFromSpreadsheet(file) {
  if (state.session.role !== "admin") throw new Error("تصدير الشهادات متاح للمدير فقط");
  const matrix = await readSpreadsheetMatrix(file);
<<<<<<< HEAD
  const grades = parseCertificateSpreadsheet(matrix);
  const count = await exportCertificateFiles(grades);
  return { count };
=======
<<<<<<< HEAD
  const grades = parseCertificateSpreadsheet(matrix);
  const count = await exportCertificateFiles(grades);
  return { count };
=======
  const records = parseCertificateSpreadsheet(matrix);
  const result = resolveCertificateGrades(records);
  if (!result.matches.length) {
    const error = new Error("لم يُعثر على أي تقييم مطابق للملف");
    error.details = result.issues;
    throw error;
  }

  if (result.issues.length || result.duplicateCount) {
    const notes = [];
    if (result.issues.length) notes.push(`تعذر مطابقة ${result.issues.length} صف`);
    if (result.duplicateCount) notes.push(`تكرر ${result.duplicateCount} صف`);
    const proceed = window.confirm(
      `تم العثور على ${result.matches.length} شهادة صالحة. ${notes.join("، ")}. هل تريد تصدير الشهادات المطابقة فقط؟`
    );
    if (!proceed) return { cancelled: true, count: 0, ...result };
  }

  const count = await exportCertificateFiles(result.matches);
  return { cancelled: false, count, ...result };
>>>>>>> 32a90c695082e6e8a53f67b6854a060db8d19c5c
>>>>>>> 6837484f284c36471d54bae754a1cbe5751fd35f
}

function closeSidebar() {
  document.body.classList.remove("sidebar-open");
  elements.sidebarToggle?.setAttribute("aria-expanded", "false");
}

function isGuestBrowsePage(page = uiState.activePage) {
  return state.session.role === "guest" && guestBrowsePages.includes(page);
}

function guestSectionTarget(page) {
  if (page === "contact") return elements.contactSection;
  return elements.pageSections.find((section) => section.dataset.page === page) || null;
}

function scrollToGuestSection(page, behavior = "smooth") {
  const target = guestSectionTarget(page);
  if (!target) return;
  target.scrollIntoView({ behavior, block: "start" });
}

function setActivePage(page) {
  const fallbackPage = allowedPages()[0] || "home";
  uiState.activePage = canAccess(page) ? page : fallbackPage;
  const meta = pageMeta[uiState.activePage] || pageMeta.home;
  const continuousGuestBrowse = isGuestBrowsePage();

  elements.navLinks.forEach((link) => {
    const target = link.dataset.navTarget;
    link.classList.toggle("active", target === uiState.activePage);
    link.classList.toggle("hidden", !canAccess(target));
    if (target === uiState.activePage) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });

  document.querySelectorAll(".nav-group").forEach((group) => {
    group.classList.toggle("hidden", !group.querySelector(".nav-link:not(.hidden)"));
  });

  elements.pageSections.forEach((section) => {
    const roles = (section.dataset.roles || "").split(",").map((role) => role.trim()).filter(Boolean);
    const roleAllowed = !roles.length || roles.includes(state.session.role);
    const showAsGuestContent = continuousGuestBrowse && guestBrowsePages.includes(section.dataset.page) && canAccess(section.dataset.page) && roleAllowed;
    const isActive = showAsGuestContent || (!continuousGuestBrowse && section.dataset.page === uiState.activePage && canAccess(section.dataset.page) && roleAllowed);
    section.classList.toggle("guest-public-section", showAsGuestContent);
    section.classList.toggle("active", isActive);
    section.classList.toggle("hidden", !isActive);
  });

  elements.roleScopedBlocks.forEach((block) => {
    if (block.classList.contains("page-section")) {
      return;
    }
    const roles = (block.dataset.roles || "").split(",").map((role) => role.trim()).filter(Boolean);
    block.classList.toggle("hidden", roles.length > 0 && !roles.includes(state.session.role));
  });

  elements.loginSection?.classList.toggle("hidden", uiState.activePage !== "login" || state.session.role !== "guest");
  elements.contactSection?.classList.toggle("hidden", continuousGuestBrowse ? false : uiState.activePage !== "contact");
  elements.contactSection?.classList.toggle("guest-public-section", continuousGuestBrowse);
  if (elements.pageTitle) elements.pageTitle.textContent = continuousGuestBrowse ? "موقع مركز أهل القرآن" : meta.title;
  if (elements.pageEyebrow) elements.pageEyebrow.textContent = continuousGuestBrowse ? "تصفح جميع الأقسام" : meta.eyebrow;
  document.title = `${continuousGuestBrowse ? "مركز أهل القرآن" : meta.title} | منصة عطاء`;
  document.body.dataset.activePage = uiState.activePage;
  document.body.dataset.guestBrowse = continuousGuestBrowse ? "true" : "false";
  closeSidebar();
}

function navigateToPage(page, updateHistory = true) {
  const nextPage = canAccess(page) ? page : (allowedPages()[0] || "home");
  setActivePage(nextPage);
  if (updateHistory && window.location.hash !== `#${nextPage}`) {
    window.history.pushState({ page: nextPage }, "", `#${nextPage}`);
  }
  if (isGuestBrowsePage(nextPage)) {
    requestAnimationFrame(() => scrollToGuestSection(nextPage));
    return;
  }
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderSession() {
  if (!elements.roleBadge) {
    return;
  }
  const isGuest = state.session.role === "guest";
  document.body.classList.remove("role-guest", "role-admin", "role-teacher");
  document.body.classList.add(`role-${state.session.role}`);
  elements.roleBadge.textContent = roleLabels[state.session.role] || roleLabels.guest;
  elements.sessionName.textContent = state.session.fullName || guestSession.fullName;
  elements.sessionMeta.textContent = isGuest
    ? "تصفح عام دون حساب"
    : `${state.session.email || ""} — ${roleLabels[state.session.role]}`;
  elements.logoutBtn?.classList.toggle("hidden", isGuest);
  elements.changePasswordBtn?.classList.toggle("hidden", isGuest);
  if (elements.userAvatar) {
    const avatarText = (state.session.fullName || roleLabels[state.session.role] || "ز").trim().charAt(0) || "ز";
    elements.userAvatar.textContent = avatarText;
  }
}

function renderStats() {
  animateValue(elements.studentsCount, state.stats.studentsCount);
  animateValue(elements.teachersCount, state.stats.teachersCount);
  animateValue(elements.announcementCount, state.stats.announcementCount);
  animateValue(elements.huffazCount, state.stats.huffazCount);
}

function clearGradeSpecificValues() {
  elements.gradeModeFields.forEach((field) => {
    if ((field.dataset.gradeModes || "") === "all") return;
    field.querySelectorAll("input, select, textarea").forEach((control) => {
      if (control.type === "number") control.value = control.defaultValue || "";
      else control.value = "";
    });
  });
}

function syncGradeFormFields({ clearHidden = false } = {}) {
  const mode = String(elements.evaluationTypeSelect?.value || "سبر مستوى").trim();
  elements.gradeModeFields.forEach((field) => {
    const modes = (field.dataset.gradeModes || "").split(",").map((item) => item.trim()).filter(Boolean);
    const isVisible = modes.includes("all") || modes.includes(mode);

    // استخدام أكثر من آلية للإخفاء حتى لا تعتمد الواجهة على نسخة CSS مخزنة في المتصفح.
    field.hidden = !isVisible;
    field.classList.toggle("hidden", !isVisible);
    field.style.display = isVisible ? "" : "none";
    field.setAttribute("aria-hidden", String(!isVisible));

    field.querySelectorAll("input, select, textarea").forEach((control) => {
      control.disabled = !isVisible;
      if (!isVisible && clearHidden) {
        if (control.type === "number") control.value = control.defaultValue || "";
        else control.value = "";
      }
    });
  });

  syncAutomaticGradeFields();
}

function setDefaultAssessmentDate() {
  const input = elements.gradeForm?.elements.assessmentDate;
  if (input && !input.value) input.value = new Date().toISOString().slice(0, 10);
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

function setDefaultHijriDate() {
  if (elements.hijriDateInput) elements.hijriDateInput.value = currentHijriDate();
}

function renderSelectOptions() {
  const circles = visibleCircles();
  const circleOptions = circles.map((circle) => `<option value="${circle.id}">${circle.name}</option>`).join("");
  const selectedCircle = uiState.gradeEntryCircle || circles[0]?.id || "";
  uiState.gradeEntryCircle = String(selectedCircle || "");
  const gradeStudents = visibleStudents().filter((student) => !selectedCircle || Number(student.circle_id) === Number(selectedCircle));

  if (elements.studentCircleSelect) {
    elements.studentCircleSelect.innerHTML = circleOptions || '<option value="">أضف حلقة أولاً</option>';
  }
  if (elements.teacherCircleSelect) {
    elements.teacherCircleSelect.innerHTML = state.circles.map((circle) => `<option value="${circle.id}">${circle.name}</option>`).join("");
  }
  if (elements.gradeCircleSelect) {
    elements.gradeCircleSelect.innerHTML = circleOptions || '<option value="">لا توجد حلقات</option>';
    elements.gradeCircleSelect.value = String(selectedCircle || "");
  }
  if (elements.gradeTeacherDisplay) {
    elements.gradeTeacherDisplay.value = selectedCircle ? (teacherNamesForCircle(selectedCircle) || "غير محدد") : "";
  }
  if (elements.studentSelect) {
    elements.studentSelect.innerHTML = gradeStudents.map((student) => `<option value="${student.id}">${student.name}</option>`).join("") || '<option value="">لا يوجد طلاب</option>';
  }
  const allCircleOptions = state.circles.map((circle) => `<option value="${circle.id}">${escapeHtml(circle.name)}</option>`).join("");
  if (elements.accountCircleSelect) elements.accountCircleSelect.innerHTML = allCircleOptions;
  if (elements.accountEditCircleSelect) elements.accountEditCircleSelect.innerHTML = allCircleOptions;

  const filterOptions = ['<option value="">كل الحلقات</option>']
    .concat(circles.map((circle) => `<option value="${circle.id}">${circle.name}</option>`))
    .join("");

  if (elements.studentFilterCircle) {
    elements.studentFilterCircle.innerHTML = filterOptions;
    elements.studentFilterCircle.value = uiState.studentCircle;
  }
  if (elements.gradeFilterCircle) {
    elements.gradeFilterCircle.innerHTML = filterOptions;
    elements.gradeFilterCircle.value = uiState.gradeCircle;
  }
  if (elements.gradeFilterType) elements.gradeFilterType.value = uiState.gradeType;
  if (elements.gradeFilterCertificate) elements.gradeFilterCertificate.value = uiState.gradeCertificate;
  syncAutomaticGradeFields();
}

function teacherNamesForCircle(circleId) {
  return state.teachers
    .filter((teacher) => (teacher.circleIds || []).includes(Number(circleId)))
    .map((teacher) => teacher.display_name)
    .join("، ");
}

function adminActions(type, item) {
  if (state.session.role !== "admin") {
    return "";
  }
  return `
    <div class="inline-actions">
      <button class="secondary-btn mini-btn" type="button" data-edit-type="${type}" data-edit-id="${item.id}">تعديل</button>
      <button class="secondary-btn mini-btn danger-btn" type="button" data-delete-type="${type}" data-delete-id="${item.id}">حذف</button>
    </div>
  `;
}

function findItem(type, id) {
  const numericId = Number(id);
  const map = {
    student: state.students,
    circle: state.circles,
    teacher: state.teachers,
    book: state.books,
    announcement: state.announcements
  };
  return (map[type] || []).find((item) => Number(item.id) === numericId) || null;
}

function controlAttributes(field) {
  return [
    field.required ? "required" : "",
    field.min !== undefined ? `min="${field.min}"` : "",
    field.max !== undefined ? `max="${field.max}"` : "",
    field.placeholder ? `placeholder="${field.placeholder}"` : ""
  ].filter(Boolean).join(" ");
}

function fieldValue(item, fieldName) {
  if (fieldName === "name") {
    return item.name ?? item.display_name ?? "";
  }
  if (fieldName === "circleId") {
    return item.circle_id ?? item.circleId ?? "";
  }
  if (fieldName === "circleIds") return item.circleIds || [];
  const snakeMap = {
    birthYear: "birth_year", previousCircle: "previous_circle", previousMemorization: "previous_memorization",
    fatherName: "father_name", motherName: "mother_name", familyMembers: "family_members",
    centerMembers: "center_members", providerJob: "provider_job", birthPlace: "birth_place",
    healthStatus: "health_status", currentMemorization: "current_memorization", previousStatus: "previous_status",
    nearbyHome: "nearby_home", notes: "student_notes"
  };
  return item[snakeMap[fieldName] || fieldName] ?? "";
}

function renderField(field, item) {
  const id = `edit-${field.name}`;
  const label = field.label;
  const value = fieldValue(item, field.name);
  const attrs = controlAttributes(field);

  if (field.type === "textarea") {
    return `
      <label class="full-span" for="${id}">
        ${label}
        <textarea id="${id}" name="${field.name}" ${attrs}>${value}</textarea>
      </label>
    `;
  }

  if (field.type === "select" || field.type === "multiselect") {
    const values = Array.isArray(value) ? value.map(String) : [String(value ?? "")];
    const options = (field.options?.() || []).map((option) => {
      const selected = values.includes(String(option.value)) ? "selected" : "";
      return `<option value="${option.value}" ${selected}>${option.label}</option>`;
    }).join("");
    return `
      <label for="${id}">
        ${label}
        <select id="${id}" name="${field.name}" ${field.type === "multiselect" ? "multiple" : ""} ${attrs}>${options}</select>
      </label>
    `;
  }

  return `
    <label for="${id}">
      ${label}
      <input id="${id}" type="${field.type || "text"}" name="${field.name}" value="${value}" ${attrs}>
    </label>
  `;
}

function openEditModal(type, item) {
  const config = editConfigs[type];
  if (!config || !elements.editModal || !elements.editFormFields || !elements.editModalTitle) {
    return;
  }
  uiState.editContext = { type, id: item.id };
  elements.editModalTitle.textContent = config.title;
  elements.editFormFields.innerHTML = config.fields.map((field) => renderField(field, item)).join("");
  elements.editModal.classList.remove("hidden");
  document.body.classList.add("modal-open");
}

function closeEditModal() {
  uiState.editContext = null;
  elements.editForm?.reset();
  elements.editModal?.classList.add("hidden");
  document.body.classList.remove("modal-open");
  if (elements.editFormFields) {
    elements.editFormFields.innerHTML = "";
  }
}

function getFieldFormValue(form, field) {
  const control = form.elements[field.name];
  if (!control) {
    return field.type === "multiselect" ? [] : "";
  }
  if (field.type === "multiselect") {
    return [...control.selectedOptions].map((option) => option.value);
  }
  return control.value;
}

async function submitEdit() {
  if (!uiState.editContext) {
    return;
  }
  const { type, id } = uiState.editContext;
  const config = editConfigs[type];
  const values = Object.fromEntries(config.fields
    .filter((field) => field.type !== "multiselect")
    .map((field) => [field.name, getFieldFormValue(elements.editForm, field)]));

  config.fields
    .filter((field) => field.type === "multiselect")
    .forEach((field) => {
      values[field.name] = getFieldFormValue(elements.editForm, field);
    });

  await api(config.endpoint(id), {
    method: "PATCH",
    body: JSON.stringify(config.payload(values))
  });

  closeEditModal();
  await loadDashboard();
  setToast("تم تحديث البيانات.");
}

async function handleDelete(type, id) {
  const item = findItem(type, id);
  const config = editConfigs[type];
  if (!item || !config) {
    return;
  }
  const confirmed = window.confirm(`هل تريد حذف ${config.itemLabel(item)}؟`);
  if (!confirmed) {
    return;
  }
  await api(config.endpoint(id), { method: "DELETE" });
  await loadDashboard();
  setToast("تم حذف العنصر.");
}
function studentCircleControls(student) {
  if (state.session.role !== "admin") return "عرض فقط";
  const options = state.circles.map((circle) => `<option value="${circle.id}" ${Number(circle.id) === Number(student.circle_id) ? "selected" : ""}>${escapeHtml(circle.name)}</option>`).join("");
  return `
    <div class="student-row-actions">
      ${adminActions("student", student)}
      <div class="student-circle-transfer">
        <select data-student-circle-select="${student.id}" aria-label="الحلقة الجديدة للطالب ${escapeHtml(student.name)}">${options}</select>
        <button class="secondary-btn mini-btn" type="button" data-change-student-circle="${student.id}">تغيير الحلقة</button>
      </div>
    </div>`;
}

function renderStudents() {
  if (!elements.studentsTableBody) {
    return;
  }

  const filtered = visibleStudents().filter((student) => {
    const nameMatch = student.name.includes(uiState.studentSearch.trim());
    const circleMatch = !uiState.studentCircle || Number(student.circle_id) === Number(uiState.studentCircle);
    return nameMatch && circleMatch;
  });

  if (!filtered.length) {
    elements.studentsTableBody.innerHTML = '<tr><td colspan="8"><div class="empty-state">لا توجد بيانات طلاب مطابقة.</div></td></tr>';
    if (elements.circleGroups) {
      elements.circleGroups.innerHTML = '<div class="empty-state">لا توجد مجموعات طلاب متاحة.</div>';
    }
    return;
  }

  elements.studentsTableBody.innerHTML = filtered.map((student) => `
    <tr>
      <td><strong>${escapeHtml(student.name)}</strong></td>
      <td>${student.birth_year || (student.age ? `${student.age} سنة` : "غير محدد")}</td>
      <td>${escapeHtml(student.circle_name || "")}</td>
      <td>${escapeHtml(student.level || "غير محدد")}</td>
      <td>${escapeHtml(student.memorization || student.current_memorization || "غير محدد")}</td>
      <td>${escapeHtml(student.guardian || "غير محدد")}</td>
      <td><span class="badge soft">${escapeHtml(student.status || "مستمر")}</span></td>
      <td>${studentCircleControls(student)}</td>
    </tr>
  `).join("");

  if (elements.circleGroups) {
    const byCircle = visibleCircles().filter((circle) => filtered.some((student) => Number(student.circle_id) === Number(circle.id)));
    elements.circleGroups.innerHTML = byCircle.map((circle) => {
      const items = filtered.filter((student) => Number(student.circle_id) === Number(circle.id));
      return `
        <article class="group-card">
          <div class="panel-head">
            <h3>${circle.name}</h3>
            <span class="badge soft">${teacherNamesForCircle(circle.id) || "بدون معلم"}</span>
          </div>
          <p>الموعد: ${circle.schedule}</p>
          <ul class="simple-list">${items.map((item) => `<li>${item.name} - ${item.level}</li>`).join("")}</ul>
          ${adminActions("circle", circle)}
        </article>
      `;
    }).join("");
  }
}

function renderTeacherCircleSummary() {
  if (!elements.teacherCircleSummary) {
    return;
  }
  if (state.session.role !== "teacher") {
    elements.teacherCircleSummary.innerHTML = "";
    return;
  }

  const circles = visibleCircles();
  elements.teacherCircleSummary.innerHTML = circles.length ? circles.map((circle) => {
    const students = visibleStudents().filter((student) => Number(student.circle_id) === Number(circle.id));
    return       `<article class="grade-card">
        <strong>${circle.name}</strong>
        <div class="grade-metrics">
          <span class="metric-pill">الموعد: ${circle.schedule}</span>
          <span class="metric-pill">عدد الطلاب: ${students.length}</span>
        </div>
        <p>طلاب الحلقة: ${students.map((student) => student.name).join("، ") || "لا يوجد طلاب مرتبطون حتى الآن"}</p>
      </article>`;
  }).join("") : '<div class="empty-state">لا توجد حلقات مرتبطة بحسابك.</div>';
}

function renderTeachersAndCircles() {
  if (elements.circlesList) {
    const circles = visibleCircles();
    elements.circlesList.innerHTML = circles.length ? circles.map((circle) => `
      <article class="grade-card">
        <strong>${circle.name}</strong>
        <div class="grade-metrics">
          <span class="metric-pill">الموعد: ${circle.schedule}</span>
          <span class="metric-pill">عدد الطلاب: ${state.students.filter((student) => Number(student.circle_id) === Number(circle.id)).length}</span>
        </div>
        <p>المعلمون: ${teacherNamesForCircle(circle.id) || "غير محدد"}</p>
        ${adminActions("circle", circle)}
      </article>
    `).join("") : '<div class="empty-state">لا توجد حلقات.</div>';
  }

  if (elements.teachersList) {
    const teachers = state.session.role === "teacher"
      ? state.teachers.filter((teacher) => Number(teacher.user_id) === Number(state.session.id))
      : state.teachers;

    elements.teachersList.innerHTML = teachers.length ? teachers.map((teacher) => `
      <article class="grade-card">
        <strong>${teacher.display_name}</strong>
        <div class="grade-metrics">
          <span class="metric-pill">البريد: ${escapeHtml(teacher.email || "غير مفعّل")}</span>
          <span class="metric-pill">الهاتف: ${teacher.phone || ""}</span>
          <span class="metric-pill">التخصص: ${teacher.specialty || ""}</span>
        </div>
        <p>الحلقات: ${(teacher.circleNames || []).join("، ") || "غير مرتبطة"}</p>
        ${state.session.role === "admin" ? adminActions("teacher", teacher) : ""}
      </article>
    `).join("") : '<div class="empty-state">لا توجد بيانات مدرسين.</div>';
  }
}

function gradeMetricsMarkup(grade) {
  const evaluationType = String(grade.evaluation_type || "متابعة دورية");
  const isLevelProbe = evaluationType === "سبر مستوى";
  const isAdministrativeProbe = evaluationType === "سبر إداري";
  const isFormalProbe = isLevelProbe || isAdministrativeProbe;
  const metrics = [`<span class="metric-pill">الحلقة: ${escapeHtml(grade.circle_name || "")}</span>`];

  if (isFormalProbe) {
    if (grade.part_or_level) {
      metrics.push(`<span class="metric-pill">${isLevelProbe ? "المستوى" : "الجزء"}: ${escapeHtml(grade.part_or_level)}</span>`);
    }
    if (isLevelProbe && grade.level_number) {
      metrics.push(`<span class="metric-pill">رقم المستوى: ${escapeHtml(grade.level_number)}</span>`);
    }
    metrics.push(`<span class="metric-pill">النتيجة: ${averageGrade(grade)}%</span>`);
    metrics.push(`<span class="metric-pill">التقييم: ${escapeHtml(ratingForGrade(grade))}</span>`);
  } else {
    metrics.push(`<span class="metric-pill">الحفظ: ${grade.memorization || 0}</span>`);
    metrics.push(`<span class="metric-pill">التلاوة: ${grade.recitation || 0}</span>`);
    metrics.push(`<span class="metric-pill">السلوك: ${grade.behavior || 0}</span>`);
    metrics.push(`<span class="metric-pill">المعدل: ${averageGrade(grade)}%</span>`);
  }

  return metrics.join("");
}

function canManageGrade(grade) {
  if (state.session.role === "admin") return true;
  return state.session.role === "teacher" && Number(grade.teacher_user_id) === Number(state.session.id);
}

function cancelGradeEdit({ resetForm = true } = {}) {
  uiState.editingGradeId = null;
  if (resetForm) elements.gradeForm?.reset();
  if (elements.gradeSubmitBtn) elements.gradeSubmitBtn.textContent = "حفظ التقييم";
  elements.cancelGradeEditBtn?.classList.add("hidden");
  syncGradeFormFields({ clearHidden: true });
  setDefaultAssessmentDate();
  setDefaultHijriDate();
  syncAutomaticGradeFields();
}

function startGradeEdit(grade) {
  if (!grade || !canManageGrade(grade) || !elements.gradeForm) return;
  uiState.editingGradeId = Number(grade.id);
  uiState.gradeEntryCircle = String(grade.circle_id || grade.student_circle_id || "");
  renderSelectOptions();

  const form = elements.gradeForm;
  elements.evaluationTypeSelect.value = grade.evaluation_type || "سبر مستوى";
  syncGradeFormFields({ clearHidden: true });
  form.elements.assessmentDate.value = String(grade.assessment_date || grade.created_at || "").slice(0, 10);
  if (elements.gradeCircleSelect) elements.gradeCircleSelect.value = uiState.gradeEntryCircle;

  if (elements.studentSelect && ![...elements.studentSelect.options].some((option) => Number(option.value) === Number(grade.student_id))) {
    elements.studentSelect.insertAdjacentHTML("beforeend", `<option value="${grade.student_id}">${escapeHtml(grade.student_name || "الطالب")}</option>`);
  }
  if (elements.studentSelect) elements.studentSelect.value = String(grade.student_id);
  if (form.elements.examiner) form.elements.examiner.value = grade.examiner || "";
  if (form.elements.honored) form.elements.honored.value = grade.honored || "";
  if (elements.gradeResultInput) elements.gradeResultInput.value = grade.result ?? "";
  if (grade.evaluation_type === "سبر إداري") {
    if (elements.administrativePartSelect && ![...elements.administrativePartSelect.options].some((option) => option.value === grade.part_or_level)) {
      elements.administrativePartSelect.insertAdjacentHTML("beforeend", `<option value="${escapeHtml(grade.part_or_level || "")}">${escapeHtml(grade.part_or_level || "")}</option>`);
    }
    if (elements.administrativePartSelect) elements.administrativePartSelect.value = grade.part_or_level || "";
  } else if (elements.partOrLevelInput) {
    elements.partOrLevelInput.value = grade.part_or_level || "";
  }
  setDefaultHijriDate();
  syncAutomaticGradeFields();
  if (elements.gradeSubmitBtn) elements.gradeSubmitBtn.textContent = "حفظ تعديل التقييم";
  elements.cancelGradeEditBtn?.classList.remove("hidden");
  form.closest(".panel")?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function renderGrades() {
  if (!elements.gradesList) {
    return;
  }

  normalizeCertificateSelection();
  const filtered = filteredGrades();
  updateCertificateSelectionMeta();

  elements.gradesList.innerHTML = filtered.length ? filtered.map((grade) => {
    const isSelected = uiState.selectedGradeIds.has(Number(grade.id));
    const showSelection = state.session.role === "admin";
    return `
    <article class="grade-card ${isSelected ? "selected-certificate" : ""}">
      <div class="grade-card-header">
        <div>
          <div class="panel-head"><strong>${escapeHtml(grade.student_name)}</strong><span class="badge">${escapeHtml(grade.evaluation_type || "متابعة دورية")}</span></div>
          <div class="grade-metrics">${gradeMetricsMarkup(grade)}</div>
        </div>
        ${showSelection ? `<label class="grade-selection-control"><input type="checkbox" data-select-grade="${grade.id}" ${isSelected ? "checked" : ""}> <span>تحديد للشهادة</span></label>` : ""}
      </div>
      ${grade.examiner ? `<p>أستاذ السبر: ${escapeHtml(grade.examiner)}</p>` : ""}
      ${grade.certificate_status ? `<p>حالة الشهادة: <strong>تم</strong></p>` : ""}
      ${grade.telegram_status ? `<p>حالة تلغرام: <strong>${escapeHtml(grade.telegram_status)}</strong>${grade.telegram_error ? ` — ${escapeHtml(grade.telegram_error)}` : ""}</p>` : ""}
      <p>${escapeHtml(grade.notes || grade.message || "لا توجد ملاحظات.")}</p>
      <small>${formatDate(grade.assessment_date || grade.created_at)}${grade.teacher_name ? ` — بواسطة ${escapeHtml(grade.teacher_name)}` : ""}</small>
      ${showSelection ? `<div class="certificate-hint">سيُستخدم القالب ${certificateTemplateKeyForGrade(grade) === "level" ? "شهادة سبر المستوى" : "الشهادة الإلكترونية"} عند التصدير.</div>` : ""}
      ${canManageGrade(grade) ? `<div class="inline-actions"><button class="secondary-btn mini-btn" type="button" data-edit-grade="${grade.id}">تعديل التقييم</button><button class="secondary-btn mini-btn danger-btn" type="button" data-delete-grade="${grade.id}">حذف التقييم</button></div>` : ""}
    </article>
  `;
  }).join("") : '<div class="empty-state">لا توجد تقييمات مطابقة.</div>';
}

function renderBooks() {
  if (!elements.booksList) return;
  const isAdmin = state.session.role === "admin";
  elements.booksList.innerHTML = state.books.length ? state.books.map((book) => {
    const hasPdf = Boolean(book.pdf_storage_name);
    const pdfInfo = hasPdf
      ? `<div class="book-file-meta"><span class="badge success">PDF متاح</span><small>${escapeHtml(book.pdf_file_name || "ملف الكتاب.pdf")}${book.pdf_size ? ` — ${formatFileSize(book.pdf_size)}` : ""}</small></div>`
      : '<div class="book-file-meta missing"><span class="badge warning">لا يوجد PDF</span><small>لم يرفق ملف للكتاب بعد.</small></div>';
    const downloadUrl = hasPdf ? window.centerCloud.bookDownloadUrl(book) : "";
    const downloadAction = downloadUrl
      ? `<a class="primary-btn mini-btn book-download-btn" href="${escapeHtml(downloadUrl)}" target="_blank" rel="noopener">تحميل الكتاب PDF</a>`
      : "";
    const adminPdfActions = isAdmin
      ? `<button class="secondary-btn mini-btn" type="button" data-replace-book-pdf="${book.id}">${hasPdf ? "استبدال PDF" : "إرفاق PDF"}</button>${hasPdf ? `<button class="secondary-btn mini-btn danger-btn" type="button" data-delete-book-pdf="${book.id}">حذف PDF</button>` : ""}`
      : "";
    return `
      <article class="book-card">
        <div class="book-card-top"><span class="badge">${escapeHtml(book.category)}</span><span class="book-pdf-icon" aria-hidden="true">PDF</span></div>
        <h3>${escapeHtml(book.title)}</h3>
        <p>المؤلف: ${escapeHtml(book.author)}</p>
        <p>${escapeHtml(book.description)}</p>
        ${pdfInfo}
        <div class="inline-actions book-actions">${downloadAction}${adminPdfActions}</div>
        ${adminActions("book", book)}
      </article>
    `;
  }).join("") : '<div class="empty-state">لا توجد كتب.</div>';
}

function renderAnnouncements() {
  if (!elements.announcementsList) {
    return;
  }
  elements.announcementsList.innerHTML = state.announcements.length ? state.announcements.map((item) => `
    <article class="announcement-card">
      <span class="badge">${formatDate(item.date)}</span>
      <h3>${item.title}</h3>
      <p>${item.content}</p>
      ${adminActions("announcement", item)}
    </article>
  `).join("") : '<div class="empty-state">لا توجد إعلانات.</div>';
}

function statusBadgeClass(status) {
  if (status === "مقبول") return "success";
  if (status === "مرفوض") return "danger";
  if (status === "قيد المراجعة") return "warning";
  return "soft";
}

function renderApplicationStatusOptions(current) {
  return applicationStatuses.map((status) => `<option value="${status}" ${status === current ? "selected" : ""}>${status}</option>`).join("");
}

function renderApplications() {
  if (!elements.applicationsList) {
    return;
  }
  elements.applicationsList.innerHTML = state.applications.length ? state.applications.map((application) => `
    <article class="grade-card application-card">
      <div class="panel-head">
        <strong>${escapeHtml(application.student_name)}</strong>
        <span class="badge ${statusBadgeClass(application.status)}">${escapeHtml(application.status)}</span>
      </div>
      <div class="grade-metrics">
        <span class="metric-pill">الدورة: ${escapeHtml(application.course)}</span>
        <span class="metric-pill">المستوى: ${escapeHtml(application.level)}</span>
        <span class="metric-pill">الفترة: ${escapeHtml(application.preferred_time)}</span>
      </div>
      <p>ولي الأمر: ${escapeHtml(application.guardian_name)}</p>
      <p>الهاتف: ${escapeHtml(application.phone)}${application.email ? ` - البريد: ${escapeHtml(application.email)}` : ""}</p>
      <div class="application-actions">
        <label>
          حالة الطلب
          <select data-application-status="${application.id}">
            ${renderApplicationStatusOptions(application.status)}
          </select>
        </label>
        <button class="save-role-btn mini-btn" type="button" data-save-application-status="${application.id}">حفظ الحالة</button>
      </div>
      <small>${formatDate(application.created_at)}</small>
    </article>
  `).join("") : '<div class="empty-state">لا توجد طلبات تسجيل.</div>';
}

function renderAccounts() {
  if (!elements.accountsTableBody) return;
  elements.accountsTableBody.innerHTML = state.users.length ? state.users.map((user) => {
    const linked = user.role === "teacher" ? (user.circleNames || []).join("، ") : "إدارة كاملة";
    return `
      <tr>
        <td><strong>${escapeHtml(user.full_name)}</strong><br><small>${escapeHtml(user.phone || "")}</small></td>
        <td dir="ltr">${escapeHtml(user.email || "")}</td>
        <td><span class="badge soft">${roleLabels[user.role] || user.role}</span></td>
        <td>${escapeHtml(linked || "غير مرتبط")}</td>
        <td><span class="badge ${user.is_active ? "success" : "danger"}">${user.is_active ? "مفعّل" : "غير مفعّل"}</span></td>
        <td><button class="secondary-btn mini-btn" type="button" data-edit-account="${user.id}">تعديل</button></td>
      </tr>`;
  }).join("") : '<tr><td colspan="6"><div class="empty-state">لا توجد حسابات.</div></td></tr>';
}

function setMultiSelectValues(select, values) {
  if (!select) return;
  const selected = new Set((values || []).map(Number));
  [...select.options].forEach((option) => { option.selected = selected.has(Number(option.value)); });
}

function toggleAccountAssignmentFields(form) {
  if (!form) return;
  const role = form.elements.role?.value;
  const teacherField = form.querySelector('[class*="teacher-field"]');
  teacherField?.classList.toggle("hidden", role !== "teacher");
}

function accountPayloadFromForm(form, isEdit = false) {
  const data = formData(form);
  return {
    fullName: data.fullName,
    email: data.email,
    phone: data.phone,
    role: data.role,
    password: data.password || "",
    isActive: data.isActive === "1",
    mustChangePassword: isEdit
      ? (Boolean(data.password) || Boolean(state.users.find((user) => Number(user.id) === Number(data.id))?.must_change_password))
      : true,
    circleIds: [...(form.elements.circleIds?.selectedOptions || [])].map((o) => Number(o.value))
  };
}

function openAccountModal(user) {
  const form = elements.accountEditForm;
  if (!form || !user) return;
  form.elements.id.value = user.id;
  form.elements.fullName.value = user.full_name || "";
  form.elements.email.value = user.email || "";
  form.elements.phone.value = user.phone || "";
  form.elements.role.value = user.role;
  form.elements.password.value = "";
  form.elements.isActive.value = user.is_active ? "1" : "0";
  setMultiSelectValues(elements.accountEditCircleSelect, user.circleIds);
  toggleAccountAssignmentFields(form);
  elements.accountModal.classList.remove("hidden");
  document.body.classList.add("modal-open");
}

function closeAccountModal() {
  elements.accountModal?.classList.add("hidden");
  elements.accountEditForm?.reset();
  document.body.classList.remove("modal-open");
}

function renderReports() {
  if (elements.reportsSummary) {
    elements.reportsSummary.innerHTML = [
      { label: "الطلاب", value: state.students.length },
      { label: "المدرسون", value: state.teachers.length },
      { label: "التقييمات", value: state.grades.length }
    ].map((item) => `
      <article class="report-card">
        <strong>${item.value}</strong>
        <span>${item.label}</span>
      </article>
    `).join("");
  }

  if (elements.reportsCards) {
    elements.reportsCards.innerHTML = state.students.length ? state.students.map((student) => {
      const grades = state.grades.filter((grade) => Number(grade.student_id) === Number(student.id));
      const avg = grades.length ? Math.round(grades.reduce((sum, grade) => sum + averageGrade(grade), 0) / grades.length) : 0;
      return `
        <article class="grade-card">
          <strong>${student.name}</strong>
          <div class="grade-metrics">
            <span class="metric-pill">الحلقة: ${student.circle_name}</span>
            <span class="metric-pill">التقييمات: ${grades.length}</span>
            <span class="metric-pill">المعدل: ${avg}%</span>
          </div>
          <p>ولي الأمر: ${student.guardian}</p>
        </article>
      `;
    }).join("") : '<div class="empty-state">لا توجد تقارير.</div>';
  }
}


function renderTelegramDeliveryStatus() {
  if (!elements.telegramDeliveryStatus) return;
  const telegram = state.integrations?.telegram || {};
  elements.telegramDeliveryStatus.classList.toggle("ready", Boolean(telegram.configured));
  elements.telegramDeliveryStatus.classList.toggle("fallback", !telegram.configured);
  elements.telegramDeliveryStatus.textContent = telegram.configured
    ? "تلغرام جاهز: بعد حفظ تقييم جديد ستُرسل الرسالة تلقائيًا إلى مجموعة الأهالي."
    : "تلغرام غير مهيأ: ستُحفظ العلامة، لكن يلزم ضبط TELEGRAM_BOT_TOKEN وTELEGRAM_CHAT_ID في ملف .env لإرسال الرسالة.";
}

function renderAuditLogs() {
  if (!elements.auditLogsList) {
    return;
  }
  if (!state.auditLogs.length) {
    elements.auditLogsList.innerHTML = '<div class="empty-state">لا توجد عمليات مسجلة بعد.</div>';
    return;
  }
  elements.auditLogsList.innerHTML = state.auditLogs.map((log) => `
    <article class="audit-card">
      <div class="audit-topline">
        <span class="badge ${log.action === "delete" ? "danger" : log.action === "backup" ? "success" : "soft"}">${auditActionLabels[log.action] || escapeHtml(log.action)}</span>
        <strong>${escapeHtml(log.summary)}</strong>
      </div>
      <div class="audit-meta">
        <span>المستخدم: ${escapeHtml(log.username || "system")}</span>
        <span>الصلاحية: ${roleLabels[log.role] || escapeHtml(log.role || "system")}</span>
        <span>الكيان: ${escapeHtml(log.entity_type)}${log.entity_id ? ` #${log.entity_id}` : ""}</span>
        <span>التاريخ: ${formatDate(log.created_at)}</span>
      </div>
    </article>
  `).join("");
}

async function loadDashboard() {
  try {
    const auth = await api("/api/auth/me");
    if (!auth.user) {
      const publicData = await api("/api/public");
      Object.assign(state, publicData, { session: { ...guestSession } });
      uiState.selectedGradeIds = new Set();
      renderAll();
      return;
    }

    const dashboard = await api("/api/dashboard");
    state.session = dashboard.session;
    state.stats = dashboard.stats;
    state.students = dashboard.students;
    state.circles = dashboard.circles;
    state.teachers = dashboard.teachers;
    state.grades = dashboard.grades;
    state.books = dashboard.books;
    state.announcements = dashboard.announcements;
    state.applications = dashboard.applications;
    state.users = dashboard.users;
    state.integrations = dashboard.integrations || {};
    state.auditLogs = dashboard.auditLogs || [];
    uiState.selectedGradeIds = new Set();
    renderAll();
    if (state.session.mustChangePassword) openPasswordModal(true);
  } catch (error) {
    const publicData = await api("/api/public").catch(() => null);
    if (publicData) {
      Object.assign(state, publicData, { session: { ...guestSession } });
    } else {
      state.session = { ...guestSession };
    }
    uiState.selectedGradeIds = new Set();
    renderAll();
  }
}

function renderAll() {
  renderSession();
  setActivePage(uiState.activePage);
  renderStats();
  renderSelectOptions();
  renderStudents();
  renderTeachersAndCircles();
  renderTeacherCircleSummary();
  renderGrades();
  renderBooks();
  renderAnnouncements();
  renderApplications();
  renderAccounts();
  renderReports();
  renderAuditLogs();
  renderTelegramDeliveryStatus();
  if (!uiState.guestInitialScrollDone && isGuestBrowsePage(uiState.activePage)) {
    uiState.guestInitialScrollDone = true;
    requestAnimationFrame(() => scrollToGuestSection(uiState.activePage, "auto"));
  }
}

function formData(form) {
  return Object.fromEntries(new FormData(form).entries());
}
elements.navLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    navigateToPage(link.dataset.navTarget);
  });
});

document.querySelectorAll("[data-nav-target]").forEach((element) => {
  if (elements.navLinks.includes(element)) {
    return;
  }
  element.addEventListener("click", (event) => {
    event.preventDefault();
    navigateToPage(element.dataset.navTarget);
  });
});

elements.loginForm?.addEventListener("submit", async (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  try {
    const payload = formData(form);
    await api("/api/auth/login", { method: "POST", body: JSON.stringify(payload) });
    form?.reset();
    await loadDashboard();
    if (state.session.role === "teacher") navigateToPage("teachers");

    else navigateToPage("home");
    setAuthMessage("تم تسجيل الدخول بنجاح.");
  } catch (error) {
    setAuthMessage(error.message, true);
  }
});

function openPasswordModal(force = false) {
  if (!elements.passwordModal) return;
  elements.passwordModal.classList.remove("hidden");
  elements.passwordModal.dataset.force = force ? "1" : "0";
  if (elements.passwordModalNote) {
    elements.passwordModalNote.textContent = force
      ? "يجب تغيير كلمة المرور المؤقتة قبل متابعة الاستخدام."
      : "استخدم كلمة مرور جديدة لا تقل عن 6 أحرف.";
  }
  if (force) elements.closePasswordModalBtn?.classList.add("hidden");
  else elements.closePasswordModalBtn?.classList.remove("hidden");
  document.body.classList.add("modal-open");
  elements.changePasswordForm?.elements.currentPassword?.focus();
}

function closePasswordModal() {
  if (elements.passwordModal?.dataset.force === "1") return;
  elements.passwordModal?.classList.add("hidden");
  elements.changePasswordForm?.reset();
  document.body.classList.remove("modal-open");
}

elements.changePasswordBtn?.addEventListener("click", () => openPasswordModal(false));
elements.closePasswordModalBtn?.addEventListener("click", closePasswordModal);
elements.passwordModal?.addEventListener("click", (event) => {
  if (event.target === elements.passwordModal) closePasswordModal();
});
elements.changePasswordForm?.addEventListener("submit", async (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const data = formData(form);
  if (data.newPassword !== data.confirmPassword) {
    setToast("تأكيد كلمة المرور غير مطابق.", true);
    return;
  }
  if (data.currentPassword === data.newPassword) {
    setToast("اختر كلمة مرور جديدة مختلفة.", true);
    return;
  }
  try {
    await api("/api/auth/change-password", {
      method: "POST",
      body: JSON.stringify({ currentPassword: data.currentPassword, newPassword: data.newPassword })
    });
    state.session.mustChangePassword = false;
    elements.passwordModal.dataset.force = "0";
    elements.passwordModal.classList.add("hidden");
    form.reset();
    document.body.classList.remove("modal-open");
    setToast("تم تغيير كلمة المرور بنجاح.");
  } catch (error) {
    setToast(error.message, true);
  }
});

elements.logoutBtn?.addEventListener("click", async () => {
  try {
    await api("/api/auth/logout", { method: "POST" });
    state.session = { ...guestSession };
    closeEditModal();
    elements.passwordModal?.classList.add("hidden");
    await loadDashboard();
    navigateToPage("home");
    setAuthMessage("تم تسجيل الخروج.");
  } catch (error) {
    setAuthMessage(error.message, true);
  }
});

elements.circleForm?.addEventListener("submit", async (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  try {
    await api("/api/circles", { method: "POST", body: JSON.stringify(formData(form)) });
    form?.reset();
    await loadDashboard();
    setToast("تمت إضافة الحلقة.");
  } catch (error) {
    setToast(error.message, true);
  }
});

elements.teacherForm?.addEventListener("submit", async (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  try {
    const payload = formData(form);
    const circleIds = [...elements.teacherCircleSelect.selectedOptions].map((option) => Number(option.value));
    await api("/api/teachers", {
      method: "POST",
      body: JSON.stringify({
        userId: Number(payload.accountUsername),
        name: payload.name,
        phone: payload.phone,
        specialty: payload.specialty,
        circleIds
      })
    });
    form?.reset();
    await loadDashboard();
    setToast("تمت إضافة المدرس.");
  } catch (error) {
    setToast(error.message, true);
  }
});

elements.studentForm?.addEventListener("submit", async (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  try {
    const payload = formData(form);
    await api("/api/students", {
      method: "POST",
      body: JSON.stringify({
        ...payload,
        birthYear: payload.birthYear ? Number(payload.birthYear) : null,
        circleId: Number(payload.circleId)
      })
    });
    form?.reset();
    await loadDashboard();
    setToast("تمت إضافة الطالب.");
  } catch (error) {
    setToast(error.message, true);
  }
});

elements.importStudentsExcelBtn?.addEventListener("click", () => {
  if (state.session.role !== "admin") {
    setToast("استيراد الطلاب متاح للمدير فقط.", true);
    return;
  }
  if (!state.circles.length) {
    setToast("أضف حلقة واحدة على الأقل قبل استيراد الطلاب.", true);
    return;
  }
  elements.importStudentsExcelInput?.click();
});

elements.importStudentsExcelInput?.addEventListener("change", async (event) => {
  const file = event.target.files?.[0];
  if (!file) return;
  const button = elements.importStudentsExcelBtn;
  const originalText = button?.textContent || "إضافة طلاب من ملف Excel";
  if (button) {
    button.disabled = true;
    button.textContent = "جارٍ فحص الملف...";
  }
  setSpreadsheetStatus(elements.studentImportStatus, "جارٍ قراءة الملف والتحقق من بيانات الطلاب...");
  try {
    const matrix = await readSpreadsheetMatrix(file);
    const parsed = parseStudentSpreadsheet(matrix);
    const defaultCircle = state.circles.find((circle) => Number(circle.id) === Number(elements.studentCircleSelect?.value));
    const defaultNote = parsed.defaultCircleCount
      ? ` سيُسند ${parsed.defaultCircleCount} منهم إلى حلقة «${defaultCircle?.name || "الحلقة المحددة"}» لعدم وجود حلقة في صفوفهم.`
      : "";
    const confirmed = window.confirm(`سيتم فحص وإضافة ${parsed.students.length} طالبًا من الملف.${defaultNote} هل تريد المتابعة؟`);
    if (!confirmed) {
      setSpreadsheetStatus(elements.studentImportStatus, "تم إلغاء الاستيراد ولم تتغير قاعدة البيانات.");
      return;
    }
    if (button) button.textContent = "جارٍ إضافة الطلاب...";
    const result = await api("/api/students/import", {
      method: "POST",
      body: JSON.stringify({ students: parsed.students })
    });
    await loadDashboard();
    const skippedNote = result.skippedCount ? `، وتجاوز ${result.skippedCount} طالبًا مكررًا ضمن الحلقة نفسها` : "";
    const message = `تمت إضافة ${result.importedCount || 0} طالبًا${skippedNote}.`;
    setSpreadsheetStatus(elements.studentImportStatus, message, "success");
    setToast(message);
  } catch (error) {
    const message = spreadsheetErrorText(error);
    setSpreadsheetStatus(elements.studentImportStatus, message, "error");
    setToast(error.message || "تعذر استيراد الطلاب", true);
  } finally {
    event.target.value = "";
    if (button) {
      button.disabled = false;
      button.textContent = originalText;
    }
  }
});

elements.gradeForm?.addEventListener("submit", async (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  try {
    syncAutomaticGradeFields();
    const payload = formData(form);
    const gradePayload = {
      ...payload,
      rating: elements.gradeRatingInput?.value || "",
      message: elements.gradeMessageInput?.value || "",
      certificateStatus: "",
      studentId: Number(payload.studentId),
      memorization: payload.memorization === undefined || payload.memorization === "" ? 0 : Number(payload.memorization),
      recitation: payload.recitation === undefined || payload.recitation === "" ? 0 : Number(payload.recitation),
      behavior: payload.behavior === undefined || payload.behavior === "" ? 0 : Number(payload.behavior),
      result: payload.result === undefined || payload.result === "" ? null : Number(payload.result),
      levelNumber: payload.evaluationType === "سبر مستوى"
        ? ({ "المستوى الأول": 1, "المستوى الثاني": 2, "المستوى الثالث": 3, "المستوى الرابع": 4, "المستوى الخامس": 5 }[payload.partOrLevel] || null)
        : null
    };
    const editingId = uiState.editingGradeId;
    const result = await api(editingId ? `/api/grades/${editingId}` : "/api/grades", {
      method: editingId ? "PATCH" : "POST",
      body: JSON.stringify(gradePayload)
    });
    cancelGradeEdit();
    await loadDashboard();
    if (editingId) {
      setToast("تم تعديل العلامة دون إعادة إرسال رسالة تلغرام.");
    } else if (result.telegram?.sent) {
      setToast("تمت إضافة العلامة وإرسال الرسالة إلى مجموعة الأهالي في تلغرام.");
    } else {
      setToast(`تم حفظ العلامة، لكن لم تُرسل رسالة تلغرام: ${result.telegram?.error || "تحقق من إعدادات البوت والمجموعة"}`, true);
    }
  } catch (error) {
    setToast(error.message, true);
  }
});

elements.bookForm?.addEventListener("submit", async (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const file = elements.bookPdfInput?.files?.[0];
  let createdBookId = null;
  let uploadCompleted = false;
  try {
    validatePdfFile(file);
    const payload = formData(form);
    delete payload.pdfFile;
    const created = await api("/api/books", { method: "POST", body: JSON.stringify(payload) });
    createdBookId = Number(created.id);
    await uploadBookPdf(createdBookId, file);
    uploadCompleted = true;
    form.reset();
    await loadDashboard();
    setToast("تمت إضافة الكتاب ورفع ملف PDF بنجاح.");
  } catch (error) {
    if (createdBookId && !uploadCompleted) {
      await api(`/api/books/${createdBookId}`, { method: "DELETE" }).catch(() => {});
    }
    setToast(error.message, true);
  }
});

elements.bookPdfReplaceInput?.addEventListener("change", async (event) => {
  const file = event.target.files?.[0];
  const bookId = uiState.pendingBookPdfId;
  event.target.value = "";
  uiState.pendingBookPdfId = null;
  if (!file || !bookId) return;
  try {
    await uploadBookPdf(bookId, file);
    await loadDashboard();
    setToast("تم رفع ملف PDF للكتاب بنجاح.");
  } catch (error) {
    setToast(error.message, true);
  }
});

elements.announcementForm?.addEventListener("submit", async (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  try {
    await api("/api/announcements", { method: "POST", body: JSON.stringify(formData(form)) });
    form?.reset();
    await loadDashboard();
    setToast("تم نشر الإعلان.");
  } catch (error) {
    setToast(error.message, true);
  }
});

elements.accountForm?.addEventListener("submit", async (event) => {
  event.preventDefault();
  try {
    await api("/api/users", { method: "POST", body: JSON.stringify(accountPayloadFromForm(event.currentTarget)) });
    event.currentTarget.reset();
    toggleAccountAssignmentFields(event.currentTarget);
    await loadDashboard();
    setToast("تم إنشاء الحساب بنجاح.");
  } catch (error) { setToast(error.message, true); }
});

elements.accountRoleSelect?.addEventListener("change", () => toggleAccountAssignmentFields(elements.accountForm));
elements.accountEditForm?.elements.role?.addEventListener("change", () => toggleAccountAssignmentFields(elements.accountEditForm));
elements.closeAccountModalBtn?.addEventListener("click", closeAccountModal);
elements.accountModal?.addEventListener("click", (event) => { if (event.target === elements.accountModal) closeAccountModal(); });
elements.accountEditForm?.addEventListener("submit", async (event) => {
  event.preventDefault();
  try {
    const id = Number(event.currentTarget.elements.id.value);
    await api(`/api/users/${id}`, { method: "PATCH", body: JSON.stringify(accountPayloadFromForm(event.currentTarget, true)) });
    closeAccountModal();
    await loadDashboard();
    setToast("تم تحديث الحساب.");
  } catch (error) { setToast(error.message, true); }
});

elements.studentSearchInput?.addEventListener("input", (event) => {
  uiState.studentSearch = event.target.value;
  renderStudents();
});

elements.studentFilterCircle?.addEventListener("change", (event) => {
  uiState.studentCircle = event.target.value;
  renderStudents();
});

elements.evaluationTypeSelect?.addEventListener("change", () => {
  clearGradeSpecificValues();
  syncGradeFormFields({ clearHidden: true });
  setDefaultHijriDate();
});

// ربط مباشر واحتياطي داخل النموذج لضمان تحديث التقدير والرسالة مع أي تغيير.
elements.gradeForm?.addEventListener("input", (event) => {
  if (event.target.matches("#gradeResultInput, #partOrLevelInput")) {
    syncAutomaticGradeFields();
  }
});

elements.gradeForm?.addEventListener("change", (event) => {
  if (event.target.matches("#studentSelect, #administrativePartSelect, #partOrLevelInput")) {
    syncAutomaticGradeFields();
  }
});

elements.gradeSearchInput?.addEventListener("input", (event) => {
  uiState.gradeSearch = event.target.value;
  renderGrades();
});

elements.gradeFilterCircle?.addEventListener("change", (event) => {
  uiState.gradeCircle = event.target.value;
  renderGrades();
});

elements.gradeFilterType?.addEventListener("change", (event) => {
  uiState.gradeType = event.target.value;
  renderGrades();
});

elements.gradeFilterCertificate?.addEventListener("change", (event) => {
  uiState.gradeCertificate = event.target.value;
  renderGrades();
});

elements.gradeCircleSelect?.addEventListener("change", (event) => {
  uiState.gradeEntryCircle = event.target.value;
  renderSelectOptions();
});

elements.certificateTemplateSelect?.addEventListener("change", () => {
  renderGrades();
});

elements.selectAllGradesBtn?.addEventListener("click", () => {
  selectAllVisibleGrades();
});

elements.clearSelectedGradesBtn?.addEventListener("click", () => {
  clearSelectedGrades();
  renderGrades();
});

elements.cancelGradeEditBtn?.addEventListener("click", () => cancelGradeEdit());

elements.exportCertificatesBtn?.addEventListener("click", async () => {
  const button = elements.exportCertificatesBtn;
  const originalText = button.textContent;
  button.disabled = true;
  button.textContent = "جارٍ تجهيز الشهادات...";
  try {
    const count = await exportSelectedCertificates();
    await loadDashboard();
    setToast(`تم تصدير ${count} شهادة وتحديث حالة الشهادة تلقائيًا.`);
  } catch (error) {
    setToast(error.message, true);
  } finally {
    button.disabled = false;
    button.textContent = originalText;
  }
});

elements.exportCertificatesFromExcelBtn?.addEventListener("click", () => {
  if (state.session.role !== "admin") {
    setToast("تصدير الشهادات متاح للمدير فقط.", true);
    return;
  }
  elements.exportCertificatesFromExcelInput?.click();
});

elements.exportCertificatesFromExcelInput?.addEventListener("change", async (event) => {
  const file = event.target.files?.[0];
  if (!file) return;
  const button = elements.exportCertificatesFromExcelBtn;
<<<<<<< HEAD
=======
<<<<<<< HEAD
>>>>>>> 6837484f284c36471d54bae754a1cbe5751fd35f
  const originalText = button?.textContent || "تحميل ملف تقييمات وتصدير الشهادات";
  if (button) {
    button.disabled = true;
    button.textContent = "جارٍ إنشاء الشهادات...";
  }
  setSpreadsheetStatus(elements.certificateExcelStatus, "جارٍ قراءة كل صف وإنشاء شهادته مباشرة...");
  try {
    const result = await exportCertificatesFromSpreadsheet(file);
    const message = `تم تصدير ${result.count} شهادة من بيانات الملف مباشرة دون الكتابة في قاعدة البيانات.`;
    setSpreadsheetStatus(elements.certificateExcelStatus, message, "success");
    setToast(`تم تصدير ${result.count} شهادة من ملف التقييمات.`);
<<<<<<< HEAD
=======
=======
  const originalText = button?.textContent || "تحميل ملف طلاب وتصدير شهاداتهم";
  if (button) {
    button.disabled = true;
    button.textContent = "جارٍ مطابقة الطلاب...";
  }
  setSpreadsheetStatus(elements.certificateExcelStatus, "جارٍ قراءة الملف ومطابقة كل طالب مع أحدث تقييم مناسب...");
  try {
    const result = await exportCertificatesFromSpreadsheet(file);
    if (result.cancelled) {
      setSpreadsheetStatus(elements.certificateExcelStatus, "تم إلغاء التصدير، ولم تتغير حالة أي شهادة في قاعدة البيانات.");
      return;
    }
    const skippedParts = [];
    if (result.issues.length) skippedParts.push(`${result.issues.length} صف غير مطابق`);
    if (result.duplicateCount) skippedParts.push(`${result.duplicateCount} صف مكرر`);
    const skippedNote = skippedParts.length ? `، مع تجاوز ${skippedParts.join(" و")}` : "";
    const message = `تم تصدير ${result.count} شهادة${skippedNote} دون تغيير حالتها في قاعدة البيانات.`;
    setSpreadsheetStatus(elements.certificateExcelStatus, message, "success");
    setToast(`تم تصدير ${result.count} شهادة دون تحديث حالة الشهادة.`);
>>>>>>> 32a90c695082e6e8a53f67b6854a060db8d19c5c
>>>>>>> 6837484f284c36471d54bae754a1cbe5751fd35f
  } catch (error) {
    const message = spreadsheetErrorText(error);
    setSpreadsheetStatus(elements.certificateExcelStatus, message, "error");
    setToast(error.message || "تعذر تصدير الشهادات من الملف", true);
  } finally {
    event.target.value = "";
    if (button) {
      button.disabled = false;
      button.textContent = originalText;
    }
  }
});

elements.exportBtn?.addEventListener("click", async () => {
  try {
    const dashboard = await api("/api/dashboard");
    const blob = new Blob([JSON.stringify(dashboard, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `quran-center-export-${new Date().toISOString().slice(0, 10)}.json`;
    link.click();
    URL.revokeObjectURL(url);
  } catch (error) {
    setToast(error.message, true);
  }
});


elements.backupBtn?.addEventListener("click", async () => {
  try {
    await window.centerCloud.downloadBackup();
    await loadDashboard();
    setToast("تم تحميل نسخة احتياطية سحابية بصيغة JSON.");
  } catch (error) {
    setToast(error.message, true);
  }
});

elements.resetBtn?.addEventListener("click", async () => {
  uiState.studentSearch = "";
  uiState.studentCircle = "";
  uiState.gradeSearch = "";
  uiState.gradeCircle = "";
  uiState.gradeType = "";
  uiState.gradeCertificate = "";
  uiState.gradeEntryCircle = "";
  uiState.editingGradeId = null;
  uiState.selectedGradeIds = new Set();
  if (elements.studentSearchInput) elements.studentSearchInput.value = "";
  if (elements.studentFilterCircle) elements.studentFilterCircle.value = "";
  if (elements.gradeSearchInput) elements.gradeSearchInput.value = "";
  if (elements.gradeFilterCircle) elements.gradeFilterCircle.value = "";
  if (elements.gradeFilterType) elements.gradeFilterType.value = "";
  if (elements.gradeFilterCertificate) elements.gradeFilterCertificate.value = "";
  cancelGradeEdit();
  await loadDashboard();
  setToast("تمت إعادة تحميل البيانات الحالية.");
});

elements.closeModalBtn?.addEventListener("click", closeEditModal);

elements.editModal?.addEventListener("click", (event) => {
  if (event.target === elements.editModal) {
    closeEditModal();
    closePasswordModal();
  }
});

elements.editForm?.addEventListener("submit", async (event) => {
  event.preventDefault();
  try {
    await submitEdit();
  } catch (error) {
    setToast(error.message, true);
  }
});

document.addEventListener("click", async (event) => {
  const replaceBookPdfButton = event.target.closest("[data-replace-book-pdf]");
  if (replaceBookPdfButton) {
    uiState.pendingBookPdfId = Number(replaceBookPdfButton.dataset.replaceBookPdf);
    elements.bookPdfReplaceInput?.click();
    return;
  }

  const deleteBookPdfButton = event.target.closest("[data-delete-book-pdf]");
  if (deleteBookPdfButton) {
    const bookId = Number(deleteBookPdfButton.dataset.deleteBookPdf);
    if (!window.confirm("هل تريد حذف ملف PDF المرفق مع بقاء بيانات الكتاب؟")) return;
    try {
      await api(`/api/books/${bookId}/pdf`, { method: "DELETE" });
      await loadDashboard();
      setToast("تم حذف ملف PDF المرفق.");
    } catch (error) {
      setToast(error.message, true);
    }
    return;
  }

  const saveApplicationStatusButton = event.target.closest("[data-save-application-status]");
  if (saveApplicationStatusButton) {
    const applicationId = Number(saveApplicationStatusButton.dataset.saveApplicationStatus);
    const select = document.querySelector(`[data-application-status="${applicationId}"]`);
    try {
      await api(`/api/applications/${applicationId}/status`, { method: "PATCH", body: JSON.stringify({ status: select.value }) });
      await loadDashboard();
      setToast("تم تحديث حالة طلب التسجيل.");
    } catch (error) {
      setToast(error.message, true);
    }
    return;
  }

  const editAccountButton = event.target.closest("[data-edit-account]");
  if (editAccountButton) {
    openAccountModal(state.users.find((user) => Number(user.id) === Number(editAccountButton.dataset.editAccount)));
    return;
  }

  const editGradeButton = event.target.closest("[data-edit-grade]");
  if (editGradeButton) {
    const grade = state.grades.find((item) => Number(item.id) === Number(editGradeButton.dataset.editGrade));
    startGradeEdit(grade);
    return;
  }

  const changeStudentCircleButton = event.target.closest("[data-change-student-circle]");
  if (changeStudentCircleButton) {
    const studentId = Number(changeStudentCircleButton.dataset.changeStudentCircle);
    const select = document.querySelector(`[data-student-circle-select="${studentId}"]`);
    const student = state.students.find((item) => Number(item.id) === studentId);
    if (!select || !student || Number(select.value) === Number(student.circle_id)) return;
    if (!window.confirm(`هل تريد نقل الطالب ${student.name} إلى الحلقة المحددة؟`)) return;
    try {
      await api(`/api/students/${studentId}/circle`, { method: "PATCH", body: JSON.stringify({ circleId: Number(select.value) }) });
      await loadDashboard();
      setToast("تم تغيير حلقة الطالب.");
    } catch (error) { setToast(error.message, true); }
    return;
  }

  const deleteGradeButton = event.target.closest("[data-delete-grade]");
  if (deleteGradeButton) {
    if (!window.confirm("هل تريد حذف هذا التقييم؟")) return;
    try {
      await api(`/api/grades/${Number(deleteGradeButton.dataset.deleteGrade)}`, { method: "DELETE" });
      await loadDashboard();
      setToast("تم حذف التقييم.");
    } catch (error) { setToast(error.message, true); }
    return;
  }

  const editButton = event.target.closest("[data-edit-type]");
  if (editButton) {
    const type = editButton.dataset.editType;
    const item = findItem(type, editButton.dataset.editId);
    if (item) {
      openEditModal(type, item);
    }
    return;
  }

  const deleteButton = event.target.closest("[data-delete-type]");
  if (deleteButton) {
    try {
      await handleDelete(deleteButton.dataset.deleteType, deleteButton.dataset.deleteId);
    } catch (error) {
      setToast(error.message, true);
    }
  }
});

function updateLiveClock() {
  if (!elements.liveClock) return;
  const now = new Date();
  elements.liveClock.textContent = new Intl.DateTimeFormat("ar", {
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit"
  }).format(now);
}

elements.sidebarToggle?.addEventListener("click", () => {
  const isOpen = document.body.classList.toggle("sidebar-open");
  elements.sidebarToggle.setAttribute("aria-expanded", String(isOpen));
});

elements.sidebarOverlay?.addEventListener("click", closeSidebar);

document.addEventListener("change", (event) => {
  const checkbox = event.target.closest?.("[data-select-grade]");
  if (!checkbox) {
    return;
  }
  toggleGradeSelection(checkbox.dataset.selectGrade, checkbox.checked);
  renderGrades();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeSidebar();
    closeEditModal();
    closePasswordModal();
  }
});

window.addEventListener("hashchange", () => {
  const page = window.location.hash.replace(/^#/, "") || "home";
  navigateToPage(page, false);
});

updateLiveClock();
setInterval(updateLiveClock, 1000);
syncGradeFormFields();
setDefaultAssessmentDate();
setDefaultHijriDate();
toggleAccountAssignmentFields(elements.accountForm);
updateCertificateFontStatus();

loadDashboard();
