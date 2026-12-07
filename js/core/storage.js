const STORAGE_KEY = "tarotdagboken_entries_v1";
const LANG_KEY = "tarotdagboken_lang";

export function loadEntries() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
  } catch {
    return [];
  }
}

export function saveEntries(entries) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
}

export function loadLang() {
  return localStorage.getItem(LANG_KEY) || "sv";
}

export function saveLang(lang) {
  localStorage.setItem(LANG_KEY, lang);
}

export function exportEntriesToJSON(entries) {
  const blob = new Blob([JSON.stringify(entries, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `tarotdagboken-backup-${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  URL.revokeObjectURL(url);
}
