export function formatDateOnly(value?: string | null) {
  if (!value) return "-";
  return new Date(value).toLocaleDateString();
}

export function calculateAge(dob?: string | null) {
  if (!dob) return "-";

  const d = new Date(dob);
  if (Number.isNaN(d.getTime())) return "-";

  const today = new Date();
  let age = today.getFullYear() - d.getFullYear();
  const m = today.getMonth() - d.getMonth();

  if (m < 0 || (m === 0 && today.getDate() < d.getDate())) age--;
  return age < 0 ? "-" : String(age);
}
