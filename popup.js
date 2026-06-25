document.addEventListener("DOMContentLoaded", async () => {
  const language = await loadLanguage();
  I18N.translatePage(language);
});

document.getElementById("openNewTab").addEventListener("click", () => {
  chrome.tabs.create({});
});

document.getElementById("openOptions").addEventListener("click", () => {
  chrome.tabs.create({ url: chrome.runtime.getURL("newtab.html#settings") });
});

function loadLanguage() {
  return new Promise((resolve) => {
    if (!globalThis.chrome?.storage?.local) {
      resolve("auto");
      return;
    }
    chrome.storage.local.get("ciaoBellezzaState", (result) => {
      resolve(result.ciaoBellezzaState?.locale?.language || "auto");
    });
  });
}
