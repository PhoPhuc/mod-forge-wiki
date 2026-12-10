export function normalizeText(str) {
  if (!str) return "";
  return String(str)
    .toLowerCase()
    .replace(/đ/g, "d")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/§[0-9a-fk-or]/gi, "")
    .trim();
}

export function stripSectionCodes(str) {
  if (!str) return "";
  return String(str).replace(/§[0-9a-fk-or]/gi, "");
}

export function formatPatchouliText(text, macros = {}) {
  if (!text) return "";
  let out = String(text);
  for (const [k, v] of Object.entries(macros)) {
    const cleanVal = String(v).replace(/\$\([^)]*\)/g, "");
    out = out.split(k).join(cleanVal);
  }
  out = out
    .replace(/\$\(br2\)/g, "\n\n")
    .replace(/\$\(br\)/g, "\n")
    .replace(/\$\(p\)/g, "\n\n")
    .replace(/\$\(l:[^)]+\)/g, "")
    .replace(/\$\(\/l\)/g, "")
    .replace(/\$\([^)]*\)/g, "");
  return out.trim();
}
