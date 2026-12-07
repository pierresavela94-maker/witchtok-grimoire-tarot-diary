import { loadEntries, loadLang, saveEntries, saveLang } from "./storage.js";

export const store = {
  lang: loadLang(),
  activeTab: "draw",
  activeGuideSubtab: "crystals",
  deckFilter: "all",
  deckSearch: "",
  journalFilter: "all",
  guideSearch: "",
  showCrystalCare: false,
  deityFilter: "all",
  spreadPreset: "time",
  currentDraw: [],
  entries: loadEntries()
};

export function setLang(lang) {
  store.lang = lang;
  saveLang(lang);
}

export function addEntry(entry) {
  store.entries.unshift(entry);
  saveEntries(store.entries);
}

export function deleteEntry(id) {
  store.entries = store.entries.filter((e) => e.id !== id);
  saveEntries(store.entries);
}

export function replaceEntries(entries) {
  store.entries = entries;
  saveEntries(store.entries);
}
