const STORAGE_KEY = "ciaoBellezzaState";
const FREE_LINK_LIMIT = 8;

const BACKGROUNDS = {
  alba: "assets/wallpapers/alba.png",
  giardino: "assets/wallpapers/giardino.png",
  mare: "assets/wallpapers/mare.png",
  notte: "assets/wallpapers/notte.png",
  carta: "assets/wallpapers/carta.png"
};

const SEARCH_ENGINES = {
  google: "https://www.google.com/search?q={query}",
  duckduckgo: "https://duckduckgo.com/?q={query}",
  brave: "https://search.brave.com/search?q={query}",
  ecosia: "https://www.ecosia.org/search?q={query}"
};

const QUOTES = [
  "Oggi basta un passo gentile nella direzione giusta.",
  "La bellezza non chiede rumore: arriva quando sei presente.",
  "Fai spazio a cio' che ti fa respirare meglio.",
  "Una giornata semplice puo' diventare una giornata memorabile.",
  "Scegli pensieri che ti tengono compagnia con rispetto.",
  "La calma e' una forma concreta di energia.",
  "Ogni piccolo progresso merita attenzione.",
  "Porta luce dove puoi, cominciando dalla prossima azione.",
  "Non devi fare tutto: devi fare bene la prossima cosa.",
  "Il tuo ritmo puo' essere morbido e comunque potente."
];

const BILLING_CONFIG = {
  firebaseProjectId: "ciao-bellezza-3829",
  stripeMonthlyLink: "https://buy.stripe.com/cNi14gbUN7zvfTI6JK38400",
  stripeYearlyLink: "https://buy.stripe.com/00weV6e2V5rnePEecc38401",
  stripePortalLink: "https://billing.stripe.com/p/login/cNi14gbUN7zvfTI6JK38400"
};

const DEFAULT_STATE = {
  locale: {
    language: "auto"
  },
  profile: {
    name: ""
  },
  appearance: {
    theme: "auto",
    clock: "digital",
    backgroundMode: "dynamic",
    customBackground: "",
    dim: 24,
    blur: 0,
    texture: true,
    font: "system",
    customCss: ""
  },
  widgets: {
    weather: true,
    quote: true,
    links: true,
    notes: true,
    pomodoro: true
  },
  search: {
    engine: "google",
    customUrl: ""
  },
  weather: {
    city: "",
    cache: null,
    updatedAt: 0
  },
  links: [
    {
      id: "group-default",
      title: "",
      links: [
        { id: "link-mail", title: "Gmail", url: "https://mail.google.com" },
        { id: "link-drive", title: "Drive", url: "https://drive.google.com" },
        { id: "link-calendar", title: "Calendar", url: "https://calendar.google.com" },
        { id: "link-notion", title: "Notion", url: "https://www.notion.so" }
      ]
    }
  ],
  notes: "",
  pomodoro: {
    mode: "focus",
    running: false,
    remaining: 25 * 60,
    focusMinutes: 25,
    breakMinutes: 5,
    endsAt: null,
    completed: 0
  },
  premium: {
    plan: "free",
    status: "inactive",
    licenseKey: "",
    email: "",
    installId: "",
    firebaseProjectId: "",
    stripeMonthlyLink: "",
    stripeYearlyLink: "",
    stripePortalLink: "",
    entitlementExpiresAt: 0,
    customerId: "",
    lastVerifiedAt: 0
  }
};

let state = structuredClone(DEFAULT_STATE);
let saveTimer = null;
let tickTimer = null;
let draggedLink = null;
let soundscapeAudio = null;

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

document.addEventListener("DOMContentLoaded", init);

async function init() {
  state = deepMerge(structuredClone(DEFAULT_STATE), await loadState());
  ensureLocalizedDefaults();
  populateLanguageSelect();
  bindEvents();
  hydrateSettings();
  renderAll();
  if (location.hash === "#settings") {
    openSettings("appearance");
  }
  refreshEntitlementOnLaunch();
  await maybeRefreshWeather();
  startClock();
  startPomodoroTicker();
  updateSearchEngineUI();
  updateWordCount();
}

function bindEvents() {
  $("#searchForm").addEventListener("submit", handleSearch);
  $("#settingsOpen").addEventListener("click", () => openSettings());
  $("#settingsClose").addEventListener("click", closeSettings);
  $("#settingsDrawer").addEventListener("click", (event) => {
    if (event.target.id === "settingsDrawer") closeSettings();
  });
  $("#focusToggle").addEventListener("click", () => document.body.classList.toggle("focus-mode"));

  $$(".tab").forEach((button) => {
    button.addEventListener("click", () => selectSettingsTab(button.dataset.tab));
  });

  $("#languageChoice").addEventListener("change", (event) => {
    state.locale.language = event.target.value;
    saveAndRender();
    if (state.weather.cache) renderWeather();
  });
  $("#nameInput").addEventListener("input", updateSetting("profile.name"));
  $("#clockType").addEventListener("change", updateSetting("appearance.clock"));
  $("#themeMode").addEventListener("change", (event) => {
    if (["light", "dark"].includes(event.target.value) && !requirePro("Dark/Light modes require Pro")) {
      event.target.value = state.appearance.theme;
      return;
    }
    setPath("appearance.theme", event.target.value);
    saveAndRender();
  });
  $("#backgroundMode").addEventListener("change", (event) => {
    if (event.target.value === "custom" && !requirePro(tr("proBackground"))) {
      event.target.value = state.appearance.backgroundMode;
      return;
    }
    setPath("appearance.backgroundMode", event.target.value);
    saveAndRender();
  });
  $("#customBackground").addEventListener("input", (event) => {
    if (!requirePro(tr("proBackground"))) return;
    setPath("appearance.customBackground", event.target.value.trim());
    saveAndRender();
  });
  $("#backgroundDim").addEventListener("input", updateSetting("appearance.dim", Number));
  $("#backgroundBlur").addEventListener("input", updateSetting("appearance.blur", Number));
  $("#textureToggle").addEventListener("change", updateSetting("appearance.texture", Boolean));
  $("#fontChoice").addEventListener("change", (event) => {
    if (["serif", "mono"].includes(event.target.value) && !requirePro("Premium typography requires Pro")) {
      event.target.value = state.appearance.font;
      return;
    }
    setPath("appearance.font", event.target.value);
    saveAndRender();
  });
  $("#customCssInput").addEventListener("input", (event) => {
    if (!requirePro(tr("proCss"))) return;
    setPath("appearance.customCss", event.target.value);
    saveAndRender();
  });

  $("#showWeather").addEventListener("change", updateSetting("widgets.weather", Boolean));
  $("#showQuote").addEventListener("change", updateSetting("widgets.quote", Boolean));
  $("#showLinks").addEventListener("change", updateSetting("widgets.links", Boolean));
  $("#showNotes").addEventListener("change", updateSetting("widgets.notes", Boolean));
  $("#showPomodoro").addEventListener("change", updateSetting("widgets.pomodoro", Boolean));
  
  $("#weatherCity").addEventListener("change", (event) => {
    state.weather.city = event.target.value.trim() || tr("defaultCity");
    state.weather.cache = null;
    state.weather.updatedAt = 0;
    saveStateSoon();
    fetchWeather();
  });
  $("#weatherRefresh").addEventListener("click", fetchWeather);

  $("#searchEngine").addEventListener("change", (event) => {
    state.search.engine = event.target.value;
    updateSearchEngineUI();
    saveAndRender();
  });
  $("#customSearchUrl").addEventListener("input", updateSetting("search.customUrl"));

  $("#addLink").addEventListener("click", () => showLinkModal());
  $("#addGroup").addEventListener("click", addGroup);
  $("#importBookmarks").addEventListener("click", importBrowserLinks);
  $("#stashTabs").addEventListener("click", stashCurrentTabs);

  $("#notesInput").addEventListener("input", (event) => {
    state.notes = event.target.value;
    saveStateSoon();
    renderNotesPreview();
    updateWordCount();
  });
  $("#noteEditTab").addEventListener("click", () => setNoteMode("edit"));
  $("#notePreviewTab").addEventListener("click", () => setNoteMode("preview"));
  $("#notesPreview").addEventListener("change", handleChecklistToggle);

  // Notes Markdown syntax helper buttons
  $$("#notesToolbar button").forEach((btn) => {
    btn.addEventListener("click", () => {
      insertMarkdown(btn.dataset.insert);
    });
  });

  // Weather widget expand details
  $("#weatherWidget").addEventListener("click", (event) => {
    event.stopPropagation();
    if (!state.weather.cache) return;
    renderWeatherDetailsCard();
    $("#weatherDetailsCard").classList.toggle("hidden");
  });

  // Search engine quick switcher dropdown toggling
  $("#searchEngineButton").addEventListener("click", (event) => {
    event.stopPropagation();
    $("#searchEngineMenu").classList.toggle("hidden");
  });

  $$(".engine-option").forEach((button) => {
    button.addEventListener("click", () => {
      const engine = button.dataset.engine;
      state.search.engine = engine;
      updateSearchEngineUI();
      saveAndRender();
      $("#searchEngineMenu").classList.add("hidden");
    });
  });

  // Dismiss dropdowns when clicking outside
  document.addEventListener("click", (event) => {
    if (!event.target.closest(".search-container")) {
      $("#searchEngineMenu").classList.add("hidden");
    }
    if (!event.target.closest(".weather-container")) {
      $("#weatherDetailsCard").classList.add("hidden");
    }
  });

  $("#pomodoroStart").addEventListener("click", togglePomodoro);
  $("#pomodoroReset").addEventListener("click", resetPomodoro);
  $("#pomodoroSkip").addEventListener("click", completePomodoroCycle);
  $("#soundscapesMode").addEventListener("change", (event) => {
    if (event.target.value !== "none" && !requirePro("Ambient Soundscapes require Pro")) {
      event.target.value = "none";
      return;
    }
    playAmbientSound(event.target.value);
  });

  $("#activatePro").addEventListener("click", activatePro);
  $("#checkoutPro").addEventListener("click", startCheckout);
  $("#manageBilling").addEventListener("click", openBillingPortal);
  $("#billingEmail").addEventListener("input", updateSetting("premium.email"));
  $("#firebaseProjectIdInput").addEventListener("change", updateSetting("premium.firebaseProjectId"));
  $("#stripeMonthlyLinkInput").addEventListener("change", updateSetting("premium.stripeMonthlyLink"));
  $("#stripeYearlyLinkInput").addEventListener("change", updateSetting("premium.stripeYearlyLink"));
  $("#stripePortalLinkInput").addEventListener("change", updateSetting("premium.stripePortalLink"));

  window.addEventListener("focus", () => {
    if (!isPro()) {
      refreshEntitlementOnLaunch();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeSettings();
      closeModal();
      $("#searchEngineMenu").classList.add("hidden");
      $("#weatherDetailsCard").classList.add("hidden");
    }
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
      event.preventDefault();
      $("#searchInput").focus();
    }
  });
}

function renderAll() {
  I18N.translatePage(state.locale.language);
  applyTheme();
  applyBackground();
  renderGreeting();
  renderQuote();
  renderWidgets();
  renderQuickLinks();
  renderNotes();
  renderPomodoro();
  renderProState();
  hydrateSettings();
  updateSearchEngineUI();
  updateWordCount();
}

function renderGreeting() {
  const hour = new Date().getHours();
  const salutation = hour < 12 ? tr("morning") : hour < 18 ? tr("afternoon") : tr("evening");
  $("#greeting").textContent = `${salutation}, ${state.profile.name || tr("beauty")}.`;
}

function renderQuote() {
  const localized = tr("quotes");
  const quotes = Array.isArray(localized) && localized.length ? localized : QUOTES;
  const quote = quotes[dayOfYear() % quotes.length];
  $("#dailyQuote").textContent = state.widgets.quote ? quote : "";
}

function startClock() {
  updateClock();
  setInterval(updateClock, 1000);
}

function updateClock() {
  const now = new Date();
  $("#clock").textContent = now.toLocaleTimeString(I18N.resolve(state.locale.language).replace("_", "-"), { hour: "2-digit", minute: "2-digit" });
  const seconds = now.getSeconds();
  const minutes = now.getMinutes() + seconds / 60;
  const hours = (now.getHours() % 12) + minutes / 60;
  
  const secHand = $(".hand.second");
  const minHand = $(".hand.minute");
  const hrHand = $(".hand.hour");
  
  if (secHand) secHand.style.transform = `rotate(${seconds * 6}deg)`;
  if (minHand) minHand.style.transform = `rotate(${minutes * 6}deg)`;
  if (hrHand) hrHand.style.transform = `rotate(${hours * 30}deg)`;
}

function applyTheme() {
  const theme = state.appearance.theme === "auto"
    ? (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light")
    : state.appearance.theme;
  document.documentElement.dataset.theme = theme;
  document.documentElement.dataset.clock = state.appearance.clock;
  document.body.dataset.font = state.appearance.font;
  $("#customCss").textContent = isPro() ? state.appearance.customCss : "";
}

function applyBackground() {
  let bg = `url("${BACKGROUNDS[selectDynamicBackground()]}")`;
  if (state.appearance.backgroundMode === "solid") {
    bg = "linear-gradient(135deg, #f8f5ef, #d8ece8 48%, #f1c9ad)";
  }
  if (state.appearance.backgroundMode === "custom" && isPro() && isSafeRemoteUrl(state.appearance.customBackground)) {
    bg = `url("${state.appearance.customBackground.replaceAll('"', "%22")}")`;
  }

  document.documentElement.style.setProperty("--bg-image", bg);
  document.documentElement.style.setProperty("--bg-dim", String(state.appearance.dim / 100));
  document.documentElement.style.setProperty("--bg-blur", `${state.appearance.blur}px`);
  document.documentElement.style.setProperty("--texture-opacity", state.appearance.texture ? "0.08" : "0");
  $("#texture").classList.toggle("off", !state.appearance.texture);
}

function selectDynamicBackground() {
  const hour = new Date().getHours();
  if (hour < 6 || hour >= 21) return "notte";
  if (hour < 11) return "alba";
  if (hour < 17) return dayOfYear() % 2 === 0 ? "giardino" : "mare";
  return "carta";
}

function renderWidgets() {
  const weatherWrap = $(".weather-container");
  if (weatherWrap) weatherWrap.classList.toggle("hidden", !state.widgets.weather);
  
  $("#linksPanel").classList.toggle("hidden", !state.widgets.links);
  $("#notesPanel").classList.toggle("hidden", !state.widgets.notes);
  $("#pomodoroPanel").classList.toggle("hidden", !state.widgets.pomodoro);
  $("#dailyQuote").classList.toggle("hidden", !state.widgets.quote);
}

function renderQuickLinks() {
  const root = $("#quickLinks");
  root.textContent = "";

  state.links.forEach((group) => {
    const groupEl = document.createElement("section");
    groupEl.className = "link-group";
    groupEl.dataset.groupId = group.id;
    groupEl.addEventListener("dragover", (event) => event.preventDefault());
    groupEl.addEventListener("drop", () => moveDraggedLinkToGroup(group.id));

    const title = document.createElement("div");
    title.className = "group-title";
    const label = document.createElement("span");
    label.textContent = group.title;
    const edit = document.createElement("button");
    edit.className = "mini-button";
    edit.type = "button";
    edit.textContent = tr("edit");
    edit.addEventListener("click", () => showGroupModal(group));
    title.append(label, edit);

    const grid = document.createElement("div");
    grid.className = "links-grid";
    group.links.forEach((link) => grid.append(createLinkTile(link, group.id)));

    groupEl.append(title, grid);
    root.append(groupEl);
  });
}

function createLinkTile(link, groupId) {
  const tile = document.createElement("a");
  tile.className = "link-tile";
  tile.href = normalizeUrl(link.url);
  tile.draggable = true;
  tile.dataset.linkId = link.id;
  tile.dataset.groupId = groupId;
  tile.addEventListener("contextmenu", (event) => {
    event.preventDefault();
    showLinkModal(link, groupId);
  });
  tile.addEventListener("dragstart", () => {
    draggedLink = { linkId: link.id, groupId };
  });

  const icon = document.createElement("span");
  icon.className = "link-icon";
  icon.textContent = link.icon || initials(link.title || link.url);

  const title = document.createElement("span");
  title.className = "link-title";
  title.textContent = link.title || domainFromUrl(link.url);

  tile.append(icon, title);
  return tile;
}

function showLinkModal(existing = null, groupId = state.links[0]?.id) {
  if (!existing && totalLinks() >= FREE_LINK_LIMIT && !requirePro(tr("freeLimit"))) return;

  const groupsOptions = state.links.map((group) => `<option value="${escapeAttr(group.id)}"${group.id === groupId ? " selected" : ""}>${escapeHtml(group.title)}</option>`).join("");
  showModal(`
    <h3>${existing ? tr("editLink") : tr("newLink")}</h3>
    <label class="field"><span>${tr("title")}</span><input id="modalTitle" value="${escapeAttr(existing?.title || "")}" placeholder="${escapeAttr(tr("calendar"))}"></label>
    <label class="field"><span>URL</span><input id="modalUrl" value="${escapeAttr(existing?.url || "")}" placeholder="https://example.com"></label>
    <label class="field"><span>${tr("textualIcon")}</span><input id="modalIcon" value="${escapeAttr(existing?.icon || "")}" maxlength="3" placeholder="CB"></label>
    <label class="field"><span>${tr("group")}</span><select id="modalGroup">${groupsOptions}</select></label>
    <div class="modal-actions">
      ${existing ? `<button id="deleteLink" class="mini-button" type="button">${tr("delete")}</button>` : ""}
      <button id="cancelModal" class="mini-button" type="button">${tr("cancel")}</button>
      <button id="saveLink" class="mini-button primary" type="button">${tr("save")}</button>
    </div>
  `);

  $("#cancelModal").addEventListener("click", closeModal);
  $("#saveLink").addEventListener("click", () => {
    const title = $("#modalTitle").value.trim();
    const url = $("#modalUrl").value.trim();
    const icon = $("#modalIcon").value.trim().slice(0, 3);
    const targetGroupId = $("#modalGroup").value;
    if (!title || !url) {
      toast(tr("fillTitleUrl"));
      return;
    }
    upsertLink({ id: existing?.id || id("link"), title, url: normalizeUrl(url), icon }, existing ? groupId : targetGroupId, targetGroupId);
    closeModal();
  });
  $("#deleteLink")?.addEventListener("click", () => {
    removeLink(existing.id, groupId);
    closeModal();
  });
}

function showGroupModal(group) {
  showModal(`
    <h3>${tr("group")}</h3>
    <label class="field"><span>${tr("groupName")}</span><input id="groupTitle" value="${escapeAttr(group.title)}"></label>
    <div class="modal-actions">
      ${state.links.length > 1 ? `<button id="deleteGroup" class="mini-button" type="button">${tr("delete")}</button>` : ""}
      <button id="cancelModal" class="mini-button" type="button">${tr("cancel")}</button>
      <button id="saveGroup" class="mini-button primary" type="button">${tr("save")}</button>
    </div>
  `);
  $("#cancelModal").addEventListener("click", closeModal);
  $("#saveGroup").addEventListener("click", () => {
    group.title = $("#groupTitle").value.trim() || tr("group");
    saveAndRender();
    closeModal();
  });
  $("#deleteGroup")?.addEventListener("click", () => {
    state.links = state.links.filter((item) => item.id !== group.id);
    saveAndRender();
    closeModal();
  });
}

function upsertLink(link, sourceGroupId, targetGroupId) {
  const sourceGroup = state.links.find((group) => group.id === sourceGroupId);
  sourceGroup.links = sourceGroup.links.filter((item) => item.id !== link.id);
  const targetGroup = state.links.find((group) => group.id === targetGroupId);
  targetGroup.links.push(link);
  saveAndRender();
}

function removeLink(linkId, groupId) {
  const group = state.links.find((item) => item.id === groupId);
  group.links = group.links.filter((link) => link.id !== linkId);
  saveAndRender();
}

function addGroup() {
  if (!requirePro(tr("proGroups"))) return;
  state.links.push({ id: id("group"), title: tr("newGroup"), links: [] });
  saveAndRender();
}

function moveDraggedLinkToGroup(targetGroupId) {
  if (!draggedLink || draggedLink.groupId === targetGroupId) return;
  if (state.links.length > 1 && !requirePro(tr("proMove"))) return;
  const source = state.links.find((group) => group.id === draggedLink.groupId);
  const target = state.links.find((group) => group.id === targetGroupId);
  const link = source.links.find((item) => item.id === draggedLink.linkId);
  if (!link || !target) return;
  source.links = source.links.filter((item) => item.id !== link.id);
  target.links.push(link);
  draggedLink = null;
  saveAndRender();
}

async function importBrowserLinks() {
  const imported = [];
  if (globalThis.chrome?.bookmarks) {
    const tree = await chromePromise(chrome.bookmarks.getTree.bind(chrome.bookmarks));
    flattenBookmarks(tree, imported);
  }
  if (globalThis.chrome?.topSites) {
    const sites = await chromePromise(chrome.topSites.get.bind(chrome.topSites));
    sites.slice(0, 10).forEach((site) => imported.push({ title: site.title, url: site.url }));
  }
  const unique = uniqueLinks(imported).slice(0, isPro() ? 30 : Math.max(0, FREE_LINK_LIMIT - totalLinks()));
  if (!unique.length) {
    toast(tr("noImport"));
    return;
  }
  const group = state.links[0];
  unique.forEach((link) => group.links.push({ id: id("link"), title: link.title || domainFromUrl(link.url), url: link.url }));
  saveAndRender();
  toast(tr("imported", { count: unique.length }));
}

function flattenBookmarks(nodes, output) {
  nodes.forEach((node) => {
    if (node.url && /^https?:\/\//.test(node.url)) output.push({ title: node.title, url: node.url });
    if (node.children) flattenBookmarks(node.children, output);
  });
}

function uniqueLinks(links) {
  const seen = new Set();
  return links.filter((link) => {
    if (!link.url || seen.has(link.url)) return false;
    seen.add(link.url);
    return true;
  });
}

function handleSearch(event) {
  event.preventDefault();
  const raw = $("#searchInput").value.trim();
  if (!raw) return;
  const target = looksLikeUrl(raw) ? normalizeUrl(raw) : buildSearchUrl(raw);
  location.href = target;
}

function buildSearchUrl(query) {
  const template = state.search.engine === "custom" && state.search.customUrl.includes("{query}")
    ? state.search.customUrl
    : SEARCH_ENGINES[state.search.engine] || SEARCH_ENGINES.google;
  return template.replace("{query}", encodeURIComponent(query));
}

function looksLikeUrl(value) {
  return /^https?:\/\//i.test(value) || (/^[^\s]+\.[^\s]{2,}/.test(value) && !value.includes(" "));
}

function updateSearchEngineUI() {
  const engine = state.search.engine;
  const iconSpan = $("#searchEngineIcon");
  const btn = $("#searchEngineButton");
  if (!iconSpan || !btn) return;
  let iconText = "G";
  let titleText = "Google";
  if (engine === "google") { iconText = "G"; titleText = "Google"; }
  else if (engine === "duckduckgo") { iconText = "🦆"; titleText = "DuckDuckGo"; }
  else if (engine === "brave") { iconText = "🦁"; titleText = "Brave"; }
  else if (engine === "ecosia") { iconText = "🌲"; titleText = "Ecosia"; }
  else if (engine === "custom") { iconText = "⚙"; titleText = "Custom"; }
  iconSpan.textContent = iconText;
  btn.title = `Search with ${titleText}`;
}

function renderNotes() {
  $("#notesInput").value = state.notes;
  renderNotesPreview();
}

function renderNotesPreview() {
  $("#notesPreview").innerHTML = markdownToHtml(state.notes);
}

function setNoteMode(mode) {
  $("#noteEditTab").classList.toggle("active", mode === "edit");
  $("#notePreviewTab").classList.toggle("active", mode === "preview");
  $("#notesInput").classList.toggle("hidden", mode !== "edit");
  $("#notesPreview").classList.toggle("hidden", mode !== "preview");
  $("#notesToolbar").classList.toggle("hidden", mode !== "edit");
}

function markdownToHtml(markdown) {
  const lines = markdown.split("\n");
  const html = [];
  let inList = false;
  const closeList = () => {
    if (inList) {
      html.push("</ul>");
      inList = false;
    }
  };

  lines.forEach((line, index) => {
    const safe = escapeHtml(line);
    const heading = /^(#{1,3})\s+(.+)/.exec(line);
    const task = /^-\s+\[( |x)\]\s+(.+)/i.exec(line);
    const bullet = /^-\s+(.+)/.exec(line);
    if (heading) {
      closeList();
      const level = heading[1].length;
      html.push(`<h${level}>${escapeHtml(heading[2])}</h${level}>`);
    } else if (task) {
      closeList();
      const checked = task[1].toLowerCase() === "x";
      html.push(`<label class="checkline"><input type="checkbox" data-line="${index}" ${checked ? "checked" : ""}> <span>${escapeHtml(task[2])}</span></label>`);
    } else if (bullet) {
      if (!inList) {
        html.push("<ul>");
        inList = true;
      }
      html.push(`<li>${escapeHtml(bullet[1])}</li>`);
    } else if (!safe.trim()) {
      closeList();
      html.push("<br>");
    } else {
      closeList();
      html.push(`<p>${safe.replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>").replace(/\*(.*?)\*/g, "<em>$1</em>")}</p>`);
    }
  });
  closeList();
  return html.join("");
}

function handleChecklistToggle(event) {
  if (!event.target.matches("input[type='checkbox'][data-line]")) return;
  const lineIndex = Number(event.target.dataset.line);
  const lines = state.notes.split("\n");
  lines[lineIndex] = lines[lineIndex].replace(/-\s+\[( |x)\]/i, `- [${event.target.checked ? "x" : " "}]`);
  state.notes = lines.join("\n");
  $("#notesInput").value = state.notes;
  saveStateSoon();
  renderNotesPreview();
  updateWordCount();
}

function insertMarkdown(type) {
  const textarea = $("#notesInput");
  const start = textarea.selectionStart;
  const end = textarea.selectionEnd;
  const text = textarea.value;
  let selected = text.substring(start, end);
  let replacement = "";
  
  if (type === "h1") {
    replacement = `# ${selected}`;
  } else if (type === "h2") {
    replacement = `## ${selected}`;
  } else if (type === "bold") {
    replacement = `**${selected || "text"}**`;
  } else if (type === "italic") {
    replacement = `*${selected || "text"}*`;
  } else if (type === "todo") {
    replacement = `- [ ] ${selected}`;
  } else if (type === "list") {
    replacement = `- ${selected}`;
  }
  
  textarea.value = text.substring(0, start) + replacement + text.substring(end);
  textarea.focus();
  textarea.selectionStart = start;
  textarea.selectionEnd = start + replacement.length;
  
  state.notes = textarea.value;
  saveStateSoon();
  renderNotesPreview();
  updateWordCount();
}

function updateWordCount() {
  const text = state.notes || "";
  const words = text.trim().split(/\s+/).filter((w) => w.length > 0).length;
  const countSpan = $("#notesCount");
  if (countSpan) {
    countSpan.textContent = `${words} ${words === 1 ? "parola" : "parole"}`;
  }
}

function triggerAutosaveBadge() {
  const dot = $(".status-dot-green");
  if (dot) {
    dot.classList.remove("pulse");
    void dot.offsetWidth; // trigger reflow
    dot.classList.add("pulse");
  }
}

async function maybeRefreshWeather() {
  if (!state.widgets.weather) return;
  const stale = !state.weather.cache || Date.now() - state.weather.updatedAt > 1000 * 60 * 45;
  if (stale) await fetchWeather();
  else renderWeather();
}

async function fetchWeather() {
  if (!state.widgets.weather) return;
  $("#weatherWidget").textContent = tr("weatherUpdating");
  try {
    const city = encodeURIComponent(state.weather.city || tr("defaultCity"));
    const geoLanguage = I18N.resolve(state.locale.language).split("_")[0];
    const geoResponse = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1&language=${geoLanguage}&format=json`);
    const geo = await geoResponse.json();
    const place = geo.results?.[0];
    if (!place) throw new Error(tr("cityNotFound"));
    
    // Updated Open-Meteo fetch with current relative_humidity_2m and wind_speed_10m, and 4 days of daily weather_code to cover today + next 3 days
    const weatherResponse = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${place.latitude}&longitude=${place.longitude}&current=temperature_2m,weather_code,relative_humidity_2m,wind_speed_10m&daily=temperature_2m_max,temperature_2m_min,weather_code&timezone=auto`);
    const weather = await weatherResponse.json();
    
    // Parse 3-day forecast details
    const forecast = [];
    const lang = I18N.resolve(state.locale.language).replace("_", "-");
    for (let i = 1; i <= 3; i++) {
      const timeStr = weather.daily.time[i];
      const date = new Date(timeStr);
      const dayName = date.toLocaleDateString(lang, { weekday: "short" });
      forecast.push({
        day: dayName,
        code: weather.daily.weather_code[i],
        min: Math.round(weather.daily.temperature_2m_min[i]),
        max: Math.round(weather.daily.temperature_2m_max[i])
      });
    }

    state.weather.cache = {
      city: place.name,
      temp: Math.round(weather.current.temperature_2m),
      code: weather.current.weather_code,
      max: Math.round(weather.daily.temperature_2m_max[0]),
      min: Math.round(weather.daily.temperature_2m_min[0]),
      wind: Math.round(weather.current.wind_speed_10m),
      humidity: Math.round(weather.current.relative_humidity_2m),
      forecast
    };
    state.weather.updatedAt = Date.now();
    saveStateSoon();
    renderWeather();
    renderWeatherDetailsCard();
  } catch (error) {
    $("#weatherWidget").textContent = tr("weatherUnavailable");
  }
}

function renderWeather() {
  const data = state.weather.cache;
  if (!data) {
    $("#weatherWidget").textContent = `${state.weather.city || tr("defaultCity")} · ${tr("weatherLabel")}`;
    return;
  }
  $("#weatherWidget").textContent = `${weatherIcon(data.code)} ${data.city}: ${data.temp}° · ${data.min}/${data.max}°`;
}

function renderWeatherDetailsCard() {
  const data = state.weather.cache;
  if (!data) return;
  
  const cityEl = $("#weatherCardCity");
  const iconEl = $("#weatherCardIcon");
  const tempEl = $("#weatherCardTemp");
  const maxEl = $("#weatherCardMax");
  const minEl = $("#weatherCardMin");
  const windEl = $("#weatherCardWind");
  const humEl = $("#weatherCardHumidity");
  const listEl = $("#weatherForecastList");
  
  if (cityEl) cityEl.textContent = data.city;
  if (iconEl) iconEl.textContent = weatherIcon(data.code);
  if (tempEl) tempEl.textContent = `${data.temp}°`;
  if (maxEl) maxEl.textContent = `Max: ${data.max}°`;
  if (minEl) minEl.textContent = `Min: ${data.min}°`;
  if (windEl) windEl.textContent = `${data.wind || 0} km/h`;
  if (humEl) humEl.textContent = `${data.humidity || 0}%`;
  
  if (listEl) {
    listEl.textContent = "";
    if (data.forecast) {
      data.forecast.forEach((item) => {
        const row = document.createElement("div");
        row.className = "forecast-item";
        row.innerHTML = `
          <span class="forecast-day">${item.day}</span>
          <span class="forecast-icon">${weatherIcon(item.code)}</span>
          <span class="forecast-temp">${item.min}° / ${item.max}°</span>
        `;
        listEl.append(row);
      });
    }
  }
}

function weatherIcon(code) {
  if ([0, 1].includes(code)) return tr("sunny");
  if ([2, 3].includes(code)) return tr("cloudy");
  if (code >= 45 && code < 60) return tr("fog");
  if (code >= 60 && code < 80) return tr("rain");
  if (code >= 80 && code < 90) return tr("showers");
  if (code >= 95) return tr("storm");
  return tr("weather");
}

function startPomodoroTicker() {
  clearInterval(tickTimer);
  tickTimer = setInterval(tickPomodoro, 1000);
  tickPomodoro();
}

function tickPomodoro() {
  if (state.pomodoro.running && state.pomodoro.endsAt) {
    state.pomodoro.remaining = Math.max(0, Math.ceil((state.pomodoro.endsAt - Date.now()) / 1000));
    if (state.pomodoro.remaining <= 0) completePomodoroCycle();
  }
  renderPomodoro();
}

function renderPomodoro() {
  const seconds = state.pomodoro.remaining;
  const mins = String(Math.floor(seconds / 60)).padStart(2, "0");
  const secs = String(seconds % 60).padStart(2, "0");
  $("#pomodoroTime").textContent = `${mins}:${secs}`;
  $("#pomodoroMode").textContent = state.pomodoro.mode === "focus" ? tr("session") : tr("break");
  $("#pomodoroStart").textContent = state.pomodoro.running ? tr("pause") : tr("start");
  const total = (state.pomodoro.mode === "focus" ? state.pomodoro.focusMinutes : state.pomodoro.breakMinutes) * 60;
  const elapsed = Math.max(0, total - seconds);
  
  const sessionsCount = document.getElementById("sessionsCount");
  if (sessionsCount) {
    sessionsCount.textContent = state.pomodoro.completed || 0;
  }

  // Set stroke progress circle dash offsets
  const circle = document.getElementById("pomodoroProgressCircle");
  if (circle) {
    const radius = circle.r.baseVal.value;
    const circumference = radius * 2 * Math.PI;
    circle.style.strokeDasharray = `${circumference} ${circumference}`;
    const percent = Math.min(100, (elapsed / total) * 100);
    const offset = circumference - (percent / 100) * circumference;
    circle.style.strokeDashoffset = offset;
  }
}

function togglePomodoro() {
  state.pomodoro.running = !state.pomodoro.running;
  state.pomodoro.endsAt = state.pomodoro.running ? Date.now() + state.pomodoro.remaining * 1000 : null;
  saveStateSoon();
  renderPomodoro();
  const select = document.getElementById("soundscapesMode");
  playAmbientSound(select ? select.value : "none");
}

function resetPomodoro() {
  state.pomodoro.running = false;
  state.pomodoro.remaining = (state.pomodoro.mode === "focus" ? state.pomodoro.focusMinutes : state.pomodoro.breakMinutes) * 60;
  state.pomodoro.endsAt = null;
  saveStateSoon();
  renderPomodoro();
  playAmbientSound("none");
}

function completePomodoroCycle() {
  if (state.pomodoro.mode === "focus") state.pomodoro.completed += 1;
  state.pomodoro.mode = state.pomodoro.mode === "focus" ? "break" : "focus";
  state.pomodoro.running = false;
  state.pomodoro.remaining = (state.pomodoro.mode === "focus" ? state.pomodoro.focusMinutes : state.pomodoro.breakMinutes) * 60;
  state.pomodoro.endsAt = null;
  beep();
  saveStateSoon();
  renderPomodoro();
  playAmbientSound("none");
}

function beep() {
  try {
    const audio = new AudioContext();
    const oscillator = audio.createOscillator();
    const gain = audio.createGain();
    oscillator.frequency.value = 660;
    gain.gain.value = 0.03;
    oscillator.connect(gain);
    gain.connect(audio.destination);
    oscillator.start();
    oscillator.stop(audio.currentTime + 0.14);
  } catch {
    // Audio is optional.
  }
}

function playAmbientSound(type) {
  if (soundscapeAudio) {
    soundscapeAudio.pause();
    soundscapeAudio = null;
  }
  if (type === "none" || !state.pomodoro.running) return;
  
  const files = {
    rain: "https://actions.google.com/sounds/v1/weather/rain_on_roof.ogg",
    cafe: "https://actions.google.com/sounds/v1/crowds/restaurant_ambience.ogg",
    ocean: "https://actions.google.com/sounds/v1/water/ocean_waves.ogg"
  };
  
  if (files[type]) {
    soundscapeAudio = new Audio(files[type]);
    soundscapeAudio.loop = true;
    soundscapeAudio.volume = 0.5;
    soundscapeAudio.play().catch(() => {});
  }
}

async function stashCurrentTabs() {
  if (!requirePro("Tab Stash requires Pro")) return;
  if (!globalThis.chrome?.tabs) {
    toast("Tab Stash requires Chrome extension environment");
    return;
  }
  try {
    const tabs = await chromePromise(chrome.tabs.query.bind(chrome.tabs), { currentWindow: true });
    const newGroup = {
      id: id("group"),
      title: "Stashed Session",
      links: []
    };
    tabs.forEach(tab => {
      if (!tab.url.startsWith("chrome://") && !tab.url.startsWith("edge://")) {
        newGroup.links.push({
          id: id("link"),
          title: tab.title || domainFromUrl(tab.url),
          url: normalizeUrl(tab.url)
        });
      }
    });
    if (newGroup.links.length > 0) {
      state.links.push(newGroup);
      saveAndRender();
      toast("Stashed " + newGroup.links.length + " tabs");
    } else {
      toast("No tabs to stash");
    }
  } catch (err) {
    toast("Error stashing tabs");
  }
}

function hydrateSettings() {
  $("#languageChoice").value = state.locale.language;
  $("#nameInput").value = state.profile.name;
  $("#clockType").value = state.appearance.clock;
  $("#themeMode").value = state.appearance.theme;
  $("#backgroundMode").value = state.appearance.backgroundMode;
  $("#customBackground").value = state.appearance.customBackground;
  $("#backgroundDim").value = state.appearance.dim;
  $("#backgroundBlur").value = state.appearance.blur;
  $("#textureToggle").checked = state.appearance.texture;
  $("#fontChoice").value = state.appearance.font;
  $("#customCssInput").value = state.appearance.customCss;
  $("#showWeather").checked = state.widgets.weather;
  $("#showQuote").checked = state.widgets.quote;
  $("#showLinks").checked = state.widgets.links;
  $("#showNotes").checked = state.widgets.notes;
  $("#showPomodoro").checked = state.widgets.pomodoro;
  $("#weatherCity").value = state.weather.city;
  $("#searchEngine").value = state.search.engine;
  $("#customSearchUrl").value = state.search.customUrl;
  $("#billingEmail").value = state.premium.email;
  $("#licenseKey").value = state.premium.licenseKey;
  $("#firebaseProjectIdInput").value = state.premium.firebaseProjectId || "";
  $("#stripeMonthlyLinkInput").value = state.premium.stripeMonthlyLink || "";
  $("#stripeYearlyLinkInput").value = state.premium.stripeYearlyLink || "";
  $("#stripePortalLinkInput").value = state.premium.stripePortalLink || "";
}

function renderProState() {
  const active = isPro();
  $("#proStatus").textContent = active ? tr("proStatusActive") : tr("proStatusFree");
  $("#customBackground").closest(".field").classList.toggle("locked", !active);
  $("#customCssInput").closest(".field").classList.toggle("locked", !active);
  $("#fontChoice").closest(".field").classList.toggle("locked", !active);
  $("#themeMode").closest(".field").classList.toggle("locked", !active);
  $("#cloudSyncToggle").closest(".check-field").classList.toggle("locked", !active);
  $("#cloudSyncToggle").disabled = !active;
  $("#soundscapesMode").classList.toggle("locked", !active);
  $("#stashTabs").classList.toggle("locked", !active);
  $("#focusMetrics").classList.toggle("hidden", !active);

  $("#addGroup").textContent = active ? tr("group") : tr("groupPro");
  $("#addGroup").title = active ? tr("add") : "Pro";
}

function isPro() {
  return state.premium.plan === "pro"
    && ["active", "trialing"].includes(state.premium.status)
    && (!state.premium.entitlementExpiresAt || state.premium.entitlementExpiresAt > Date.now());
}

function requirePro(message) {
  if (isPro()) return true;
  toast(message);
  openSettings("pro");
  return false;
}

async function activatePro() {
  const key = $("#licenseKey").value.trim();
  if (!/^[a-z0-9_-]{8,}$/i.test(key)) {
    toast(tr("invalidLicense"));
    return;
  }
  state.premium.licenseKey = key;
  await verifyEntitlement();
}

async function startCheckout() {
  const email = $("#billingEmail").value.trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    toast(tr("billingEmailRequired"));
    return;
  }
  state.premium.email = email;
  const plan = document.querySelector("input[name='billingPlan']:checked")?.value || "monthly";
  saveStateSoon();

  const monthlyLink = getBillingValue("stripeMonthlyLink");
  const yearlyLink = getBillingValue("stripeYearlyLink");
  const checkoutBaseUrl = plan === "yearly" ? yearlyLink : monthlyLink;

  if (!checkoutBaseUrl) {
    toast("Stripe Payment Link not configured");
    return;
  }

  try {
    const url = new URL(checkoutBaseUrl);
    url.searchParams.set("prefilled_email", email);
    url.searchParams.set("client_reference_id", state.premium.installId);
    openExternal(url.toString());
  } catch (err) {
    console.error("Invalid Stripe checkout URL:", err);
    toast(tr("checkoutUnavailable"));
  }
}

async function verifyEntitlement(silent = false) {
  const licenseKey = state.premium.licenseKey?.trim();
  const installId = state.premium.installId;
  const projectId = getBillingValue("firebaseProjectId");

  if (!projectId) {
    if (!silent) toast("Firebase Project ID not configured");
    return;
  }

  const applyFree = () => {
    applyEntitlement({ active: false, plan: "free", status: "inactive" });
    saveAndRender();
  };

  try {
    let entitlementData = null;

    if (licenseKey) {
      const url = `https://firestore.googleapis.com/v1/projects/${projectId}/databases/(default)/documents/licenses/${licenseKey}`;
      const response = await fetch(url);
      if (response.ok) {
        const doc = await response.json();
        entitlementData = parseFirestoreDocument(doc, licenseKey);
      }
    }

    if (!entitlementData && installId) {
      const url = `https://firestore.googleapis.com/v1/projects/${projectId}/databases/(default)/documents/installs/${installId}`;
      const response = await fetch(url);
      if (response.ok) {
        const doc = await response.json();
        const associatedKey = doc.fields?.licenseKey?.stringValue;
        if (associatedKey) {
          const licUrl = `https://firestore.googleapis.com/v1/projects/${projectId}/databases/(default)/documents/licenses/${associatedKey}`;
          const licResponse = await fetch(licUrl);
          if (licResponse.ok) {
            const licDoc = await licResponse.json();
            entitlementData = parseFirestoreDocument(licDoc, associatedKey);
          }
        }
      }
    }

    if (entitlementData) {
      const wasPro = isPro();
      applyEntitlement(entitlementData);
      state.premium.lastVerifiedAt = Date.now();
      saveAndRender();
      if (!silent) {
        toast(isPro() ? tr("licenseVerified") : tr("licenseInactive"));
      } else if (!wasPro && isPro()) {
        toast(tr("licenseVerified"));
      }
    } else {
      applyFree();
      if (!silent && licenseKey) {
        toast(tr("licenseInactive"));
      }
    }
  } catch (error) {
    console.error("Verification error:", error);
    if (!silent) {
      applyFree();
      toast(tr("checkoutUnavailable"));
    }
  }
}

async function openBillingPortal() {
  const portalLink = getBillingValue("stripePortalLink");
  if (!portalLink) {
    toast("Stripe Portal Link not configured");
    return;
  }
  try {
    const url = new URL(portalLink);
    if (state.premium.email) {
      url.searchParams.set("prefilled_email", state.premium.email);
    }
    openExternal(url.toString());
  } catch (err) {
    console.error("Invalid Stripe portal URL:", err);
    toast(tr("billingPortalUnavailable"));
  }
}

function applyEntitlement(result) {
  state.premium.plan = result.active ? "pro" : "free";
  state.premium.status = result.status || "inactive";
  state.premium.licenseKey = result.licenseKey || state.premium.licenseKey;
  state.premium.customerId = result.customerId || "";
  state.premium.entitlementExpiresAt = result.expiresAt || 0;
}

function getBillingValue(key) {
  return state.premium[key] || BILLING_CONFIG[key];
}

function parseFirestoreDocument(doc, licenseKey) {
  const fields = doc.fields || {};
  const status = fields.status?.stringValue || "inactive";
  const plan = fields.plan?.stringValue || "free";
  const expiresAt = parseInt(fields.expiresAt?.integerValue || "0", 10);
  const customerId = fields.customerId?.stringValue || "";

  const active = plan === "pro"
    && ["active", "trialing"].includes(status)
    && (!expiresAt || expiresAt > Date.now());

  return {
    active,
    plan: active ? "pro" : "free",
    status,
    licenseKey,
    customerId,
    expiresAt
  };
}

function openExternal(url) {
  if (globalThis.chrome?.tabs) {
    chrome.tabs.create({ url });
    return;
  }
  location.href = url;
}

function openSettings(tab = null) {
  $("#settingsDrawer").classList.add("open");
  $("#settingsDrawer").setAttribute("aria-hidden", "false");
  if (tab) selectSettingsTab(tab);
}

function closeSettings() {
  $("#settingsDrawer").classList.remove("open");
  $("#settingsDrawer").setAttribute("aria-hidden", "true");
  if (location.hash === "#settings") history.replaceState(null, "", location.pathname);
}

function selectSettingsTab(name) {
  $$(".tab").forEach((button) => button.classList.toggle("active", button.dataset.tab === name));
  $$(".tab-panel").forEach((panel) => panel.classList.toggle("active", panel.dataset.panel === name));
}

function showModal(html) {
  $("#modalRoot").innerHTML = `<div class="modal-backdrop"><div class="modal">${html}</div></div>`;
  $(".modal-backdrop").addEventListener("click", (event) => {
    if (event.target.className === "modal-backdrop") closeModal();
  });
}

function closeModal() {
  $("#modalRoot").textContent = "";
}

function toast(message) {
  const el = $("#toast");
  el.textContent = message;
  el.classList.add("show");
  clearTimeout(el._timer);
  el._timer = setTimeout(() => el.classList.remove("show"), 2600);
}

function updateSetting(path, transform = (value) => value) {
  return (event) => {
    const value = event.target.type === "checkbox" ? event.target.checked : event.target.value;
    setPath(path, transform(value));
    saveAndRender();
  };
}

function saveAndRender() {
  saveStateSoon();
  renderAll();
}

function saveStateSoon() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    saveState(state);
    triggerAutosaveBadge();
  }, 180);
}

async function loadState() {
  if (globalThis.chrome?.storage?.local) {
    const result = await chromePromise(chrome.storage.local.get.bind(chrome.storage.local), STORAGE_KEY);
    return result[STORAGE_KEY] || {};
  }
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
  } catch {
    return {};
  }
}

async function saveState(value) {
  if (globalThis.chrome?.storage?.local) {
    await chromePromise(chrome.storage.local.set.bind(chrome.storage.local), { [STORAGE_KEY]: value });
    return;
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(value));
}

function chromePromise(fn, ...args) {
  return new Promise((resolve, reject) => {
    fn(...args, (result) => {
      const error = chrome.runtime?.lastError;
      if (error) reject(error);
      else resolve(result);
    });
  });
}

function setPath(path, value) {
  const parts = path.split(".");
  const last = parts.pop();
  let cursor = state;
  parts.forEach((part) => {
    cursor = cursor[part];
  });
  cursor[last] = value;
}

function deepMerge(target, source) {
  Object.entries(source || {}).forEach(([key, value]) => {
    if (value && typeof value === "object" && !Array.isArray(value)) {
      target[key] = deepMerge(target[key] || {}, value);
    } else {
      target[key] = value;
    }
  });
  return target;
}

function ensureLocalizedDefaults() {
  if (!state.premium.installId) state.premium.installId = `cb_install_${globalThis.crypto?.randomUUID ? crypto.randomUUID() : id("install")}`;
  if (!state.profile.name) state.profile.name = tr("beauty");
  if (!state.weather.city) state.weather.city = tr("defaultCity");
  if (!state.notes) state.notes = tr("notesPlaceholder");
  if (state.links?.[0] && !state.links[0].title) state.links[0].title = tr("everyDay");
}

function refreshEntitlementOnLaunch() {
  const lastCheck = state.premium.lastVerifiedAt || 0;
  const isRecentlyChecked = Date.now() - lastCheck < 1000 * 60 * 5; // 5 minuti
  
  if (state.premium.licenseKey || !isRecentlyChecked) {
    verifyEntitlement(true);
  }
}

function populateLanguageSelect() {
  const select = $("#languageChoice");
  select.textContent = "";
  I18N.languages.forEach(([value, label]) => {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = label;
    select.append(option);
  });
}

function tr(key, params = {}) {
  return I18N.t(key, params, state.locale?.language || "auto");
}

function totalLinks() {
  return state.links.reduce((total, group) => total + group.links.length, 0);
}

function id(prefix) {
  return `${prefix}-${Math.random().toString(36).slice(2, 10)}`;
}

function dayOfYear() {
  const now = new Date();
  const start = new Date(now.getFullYear(), 0, 0);
  return Math.floor((now - start) / 86400000);
}

function normalizeUrl(url) {
  const trimmed = url.trim();
  return /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
}

function isSafeRemoteUrl(url) {
  try {
    const parsed = new URL(url);
    return ["https:", "http:"].includes(parsed.protocol);
  } catch {
    return false;
  }
}

function domainFromUrl(url) {
  try {
    return new URL(normalizeUrl(url)).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

function initials(value) {
  const words = String(value || "CB").replace(/^https?:\/\//, "").split(/[\s.-]+/).filter(Boolean);
  return words.slice(0, 2).map((word) => word[0]?.toUpperCase()).join("") || "CB";
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function escapeAttr(value) {
  return escapeHtml(value);
}
