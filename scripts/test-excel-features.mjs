import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";

const root = path.resolve(import.meta.dirname, "..");
const appPath = path.join(root, "public/scripts/app.js");
const htmlPath = path.join(root, "public/index.html");
const apiPath = path.join(root, "supabase/functions/center-api/index.ts");
const appSource = fs.readFileSync(appPath, "utf8");
const htmlSource = fs.readFileSync(htmlPath, "utf8");
const apiSource = fs.readFileSync(apiPath, "utf8");

const helperStart = appSource.indexOf("const spreadsheetFileMaxBytes");
const helperEnd = appSource.indexOf("function validatePdfFile", helperStart);
assert.ok(helperStart >= 0 && helperEnd > helperStart, "Spreadsheet helper block is missing");

const state = { circles: [], grades: [] };
const elements = { studentCircleSelect: { value: "2" } };
<<<<<<< HEAD
=======
<<<<<<< HEAD
>>>>>>> 6837484f284c36471d54bae754a1cbe5751fd35f
const context = vm.createContext({
  state,
  elements,
  window: {},
  console,
  automaticProbeRating(result) {
    const score = Number(result);
    if (score > 98) return "ممتاز";
    if (score > 95) return "جيد جدًا";
    if (score > 92) return "جيد";
    if (score >= 90) return "مقبول";
    return "";
  }
});
<<<<<<< HEAD
=======
=======
const context = vm.createContext({ state, elements, window: {}, console });
>>>>>>> 32a90c695082e6e8a53f67b6854a060db8d19c5c
>>>>>>> 6837484f284c36471d54bae754a1cbe5751fd35f
const helperSource = appSource.slice(helperStart, helperEnd);
new vm.Script(`${helperSource}
globalThis.excelTestApi = {
  normalizeLookupValue,
  parseStudentSpreadsheet,
<<<<<<< HEAD
  parseCertificateSpreadsheet
=======
<<<<<<< HEAD
  parseCertificateSpreadsheet
=======
  parseCertificateSpreadsheet,
  resolveCertificateGrades
>>>>>>> 32a90c695082e6e8a53f67b6854a060db8d19c5c
>>>>>>> 6837484f284c36471d54bae754a1cbe5751fd35f
};`).runInContext(context);

const excel = context.excelTestApi;
const backendNormalizerStart = apiSource.indexOf("function normalizeMatchText");
const backendNormalizerEnd = apiSource.indexOf("\nfunction integer", backendNormalizerStart);
assert.ok(backendNormalizerStart >= 0 && backendNormalizerEnd > backendNormalizerStart);
const backendContext = vm.createContext({});
const backendNormalizerSource = apiSource.slice(backendNormalizerStart, backendNormalizerEnd).replace("value: unknown", "value");
new vm.Script(`${backendNormalizerSource}
globalThis.normalizeMatchTextForTest = normalizeMatchText;`).runInContext(backendContext);
[
  ["مُحَمَّد  أحمد", "محمد أحمد"],
  ["حلقة الهُدى", "حلقة الهدى"],
  ["هبة", "هبه"]
].forEach(([left, right]) => {
  assert.equal(excel.normalizeLookupValue(left), excel.normalizeLookupValue(right));
  assert.equal(backendContext.normalizeMatchTextForTest(left), excel.normalizeLookupValue(left));
});

state.circles = [
  { id: 1, name: "حلقة النور" },
  { id: 2, name: "حلقة الهدى" }
];

const imported = excel.parseStudentSpreadsheet([
  ["اسم الطالب", "الحلقة", "سنة الميلاد", "رقم الهاتف"],
  ["مُحَمَّد أحمد", "حلقة النور", "٢٠١٠", "0999999999"],
  ["أحمد محمود", "", 2012, "0988888888"]
]);
assert.equal(imported.students.length, 2);
assert.equal(imported.students[0].circleId, 1);
assert.equal(imported.students[0].birthYear, 2010);
assert.equal(imported.students[1].circleId, 2);
assert.equal(imported.defaultCircleCount, 1);

assert.throws(() => excel.parseStudentSpreadsheet([
  ["اسم الطالب", "الحلقة"],
  ["طالب صالح", "حلقة غير موجودة"]
]), /لم تُضف أي بيانات/);

<<<<<<< HEAD
=======
<<<<<<< HEAD
>>>>>>> 6837484f284c36471d54bae754a1cbe5751fd35f
const certificateRows = excel.parseCertificateSpreadsheet([
  ["اسم الطالب", "نوع التقييم", "الجزء أو المستوى", "النتيجة", "اسم الحلقة", "رقم المستوى"],
  ["محمد أحمد", "سبر مستوى", "من سورة الناس إلى سورة الضحى", "٩٩", "حلقة النور", "2"],
  ["أحمد محمود", "سبر إداري", "الجزء الأول", "96", "حلقة الهدى", ""]
]);
assert.equal(certificateRows.length, 2);
assert.equal(certificateRows[0].student_name, "محمد أحمد");
assert.equal(certificateRows[0].result, 99);
assert.equal(certificateRows[0].rating, "ممتاز");
assert.equal(certificateRows[0].level_number, 2);
assert.equal(certificateRows[1].evaluation_type, "سبر إداري");

assert.throws(() => excel.parseCertificateSpreadsheet([
  ["اسم الطالب", "نوع التقييم", "الجزء أو المستوى"],
  ["محمد أحمد", "سبر مستوى", "المستوى الأول"]
]), /النتيجة/);

assert.throws(() => excel.parseCertificateSpreadsheet([
  ["اسم الطالب", "نوع التقييم", "الجزء أو المستوى", "النتيجة"],
  ["محمد أحمد", "نوع خاطئ", "المستوى الأول", "101"]
]), /لم تُصدَّر أي شهادة/);
<<<<<<< HEAD
=======
=======
state.grades = [
  { id: 1, student_id: 10, student_name: "محمد أحمد", circle_id: 1, circle_name: "حلقة النور", evaluation_type: "سبر مستوى", part_or_level: "المستوى الأول", assessment_date: "2026-01-01" },
  { id: 2, student_id: 10, student_name: "محمد أحمد", circle_id: 1, circle_name: "حلقة النور", evaluation_type: "سبر مستوى", part_or_level: "المستوى الثاني", assessment_date: "2026-08-01" },
  { id: 3, student_id: 11, student_name: "أحمد محمود", circle_id: 2, circle_name: "حلقة الهدى", evaluation_type: "سبر إداري", part_or_level: "الجزء الأول", assessment_date: "2026-07-01" }
];

const listRecords = excel.parseCertificateSpreadsheet([["محمد أحمد"], ["أحمد محمود"]]);
const listResult = excel.resolveCertificateGrades(listRecords);
assert.deepEqual(Array.from(listResult.matches, (grade) => grade.id), [2, 3]);
assert.equal(listResult.issues.length, 0);

state.grades.push({
  id: 4,
  student_id: 12,
  student_name: "مُحَمَّد أحمد",
  circle_id: 2,
  circle_name: "حلقة الهدى",
  evaluation_type: "سبر مستوى",
  part_or_level: "المستوى الأول",
  assessment_date: "2026-08-20"
});
const ambiguous = excel.resolveCertificateGrades(excel.parseCertificateSpreadsheet([
  ["اسم الطالب"],
  ["محمد أحمد"]
]));
assert.equal(ambiguous.matches.length, 0);
assert.equal(ambiguous.issues.length, 1);

const resolvedByCircle = excel.resolveCertificateGrades(excel.parseCertificateSpreadsheet([
  ["اسم الطالب", "الحلقة"],
  ["محمد أحمد", "حلقة النور"],
  ["محمد أحمد", "حلقة النور"]
]));
assert.equal(resolvedByCircle.matches[0].id, 2);
assert.equal(resolvedByCircle.duplicateCount, 1);
>>>>>>> 32a90c695082e6e8a53f67b6854a060db8d19c5c
>>>>>>> 6837484f284c36471d54bae754a1cbe5751fd35f

const excelExportStart = appSource.indexOf("async function exportCertificatesFromSpreadsheet");
const excelExportEnd = appSource.indexOf("\nfunction closeSidebar", excelExportStart);
const excelExportSource = appSource.slice(excelExportStart, excelExportEnd);
assert.ok(excelExportStart >= 0 && excelExportEnd > excelExportStart);
assert.equal(excelExportSource.includes("api("), false, "Excel certificate export must not call the API");
assert.match(appSource, /exportSelectedCertificates[\s\S]*\/api\/grades\/\$\{grade\.id\}\/certificate/);

const xlsxScriptIndex = htmlSource.indexOf("xlsx.full.min.js");
<<<<<<< HEAD
const appScriptIndex = htmlSource.indexOf("./scripts/app.js?v=4.1.1");
=======
<<<<<<< HEAD
const appScriptIndex = htmlSource.indexOf("./scripts/app.js?v=4.1.1");
=======
const appScriptIndex = htmlSource.indexOf("./scripts/app.js?v=4.1.0");
>>>>>>> 32a90c695082e6e8a53f67b6854a060db8d19c5c
>>>>>>> 6837484f284c36471d54bae754a1cbe5751fd35f
assert.ok(xlsxScriptIndex >= 0 && appScriptIndex > xlsxScriptIndex, "XLSX must load before app.js");
assert.match(htmlSource, /id="importStudentsExcelBtn"/);
assert.match(htmlSource, /id="exportCertificatesFromExcelBtn"/);
assert.match(apiSource, /path === "\/api\/students\/import"/);
assert.match(apiSource, /from\("students"\)\.insert\(rowsToInsert\)/);

console.log("Excel student import and certificate export tests passed.");
