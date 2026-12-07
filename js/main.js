import { store, setLang, replaceEntries } from "./core/store.js";
import { exportEntriesToJSON } from "./core/storage.js";
import { TRANSLATIONS } from "./core/i18n.js";
import { renderDrawView, bindDrawEvents } from "./views/draw-view.js";
import { renderJournalView, bindJournalEvents } from "./views/journal-view.js";
import { renderDeckView, bindDeckEvents } from "./views/deck-view.js";
import { renderMoonView, bindMoonEvents } from "./views/moon-view.js";
import { renderGuidesView, bindGuidesEvents } from "./views/guides-view.js";

function updateStaticUI() {
  const tr = TRANSLATIONS[store.lang];
  document.querySelector("header h1").textContent = tr.appTitle;
  document.getElementById("backup-btn").textContent = tr.backup;
  document.getElementById("lang-toggle").textContent = store.lang === "sv" ? "SV → EN" : "EN → SV";

  document.querySelectorAll(".nav-btn").forEach((btn) => {
    const tab = btn.dataset.tab;
    const label = btn.querySelector(".nav-label");
    if (label && tr.nav[tab]) label.textContent = tr.nav[tab];

    const isActive = tab === store.activeTab;
    btn.classList.toggle("is-active", isActive);
    btn.classList.toggle("font-semibold", isActive);
  });
}

function openBackupModal() {
  const tr = TRANSLATIONS[store.lang].backupModal;
  const modal = document.createElement("div");
  modal.id = "backup-modal";
  modal.className = "fixed inset-0 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 z-50";
  modal.innerHTML = `
    <div class="gold-card rounded-2xl max-w-sm w-full p-5 space-y-4">
      <h3 class="font-display text-lg font-semibold text-gold-300">${tr.title}</h3>
      <p class="text-sm text-purple-200/80">${tr.desc}</p>
      <div class="space-y-2.5">
        <button id="export-json-btn" class="gold-btn w-full py-2.5 rounded-lg text-sm">${tr.exportBtn}</button>
        <label class="block w-full py-2.5 rounded-lg bg-plum-900 hover:bg-plum-800 text-center text-sm text-gold-300 cursor-pointer border border-gold-500/35 transition">
          ${tr.importBtn}
          <input id="import-json-input" type="file" accept=".json" class="hidden" />
        </label>
      </div>
      <button id="close-backup-modal" class="w-full py-1.5 text-xs text-purple-300/60 hover:text-gold-300">${tr.close}</button>
    </div>
  `;
  document.body.appendChild(modal);

  document.getElementById("close-backup-modal").onclick = () => modal.remove();
  document.getElementById("export-json-btn").onclick = () => exportEntriesToJSON(store.entries);
  document.getElementById("import-json-input").onchange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result);
        if (!Array.isArray(parsed)) throw new Error();
        replaceEntries(parsed);
        alert(tr.importSuccess);
        modal.remove();
        render();
      } catch {
        alert(tr.importError);
      }
    };
    reader.readAsText(file);
  };
}

function render() {
  updateStaticUI();
  const container = document.getElementById("app-content");

  if (store.activeTab === "draw") {
    container.innerHTML = renderDrawView();
    bindDrawEvents(render);
  } else if (store.activeTab === "journal") {
    container.innerHTML = renderJournalView();
    bindJournalEvents(render);
  } else if (store.activeTab === "deck") {
    container.innerHTML = renderDeckView();
    bindDeckEvents(render);
  } else if (store.activeTab === "moon") {
    container.innerHTML = renderMoonView();
    bindMoonEvents(render);
  } else if (store.activeTab === "guides") {
    container.innerHTML = renderGuidesView();
    bindGuidesEvents(render);
  }
}

document.getElementById("lang-toggle").onclick = () => {
  setLang(store.lang === "sv" ? "en" : "sv");
  render();
};

document.getElementById("backup-btn").onclick = openBackupModal;

document.querySelectorAll(".nav-btn").forEach((btn) => {
  btn.onclick = () => {
    store.activeTab = btn.dataset.tab;
    render();
  };
});

render();
