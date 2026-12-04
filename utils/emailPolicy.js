export const OFFICIAL_STUDENT_EMAIL_ERROR =
  "Please use your official university email (@students.au.edu.pk).";

export function normalizeEmail(email) {
  return String(email || "").trim().toLowerCase();
}

export function isOfficialStudentEmail(email) {
  return normalizeEmail(email).endsWith("@students.au.edu.pk");
}
