const styles = `
:host { --ink:#172b25; --muted:#718078; --line:#e7ece8; --paper:#f6f8f5; --green:#245c47; --lime:#c6f36b; --orange:#f0a66f; display:block; min-height:100vh; color:var(--ink); font:15px/1.5 var(--paper-font-body1_-_font-family,Inter,system-ui,sans-serif); background:var(--paper); }
* { box-sizing:border-box; }
button,input,select,textarea { font:inherit; }
button { cursor:pointer; }
.app { min-height:100vh; padding:24px clamp(16px,4vw,56px) 56px; max-width:1440px; margin:auto; }
header { display:flex; align-items:center; justify-content:space-between; gap:16px; margin-bottom:30px; }
.brand { display:flex; align-items:center; gap:12px; font-size:17px; font-weight:800; letter-spacing:-.03em; }
.mark { width:42px; height:42px; display:grid; place-items:center; background:var(--lime); border-radius:14px; color:var(--green); font-size:21px; }
.user { color:var(--muted); font-size:13px; }
.nav { display:flex; gap:8px; overflow:auto; padding:4px; background:#edf1ed; border-radius:14px; }
.nav button { border:0; border-radius:10px; padding:9px 14px; color:var(--muted); background:transparent; white-space:nowrap; font-size:13px; font-weight:700; }
.nav button.active { background:#fff; color:var(--green); box-shadow:0 2px 8px #18382a0d; }
main { margin-top:28px; }
.eyebrow { color:var(--green); font-size:11px; font-weight:800; letter-spacing:.12em; text-transform:uppercase; }
h1,h2,h3,p { margin-top:0; }
h1 { margin:7px 0 10px; font-size:clamp(28px,4vw,42px); letter-spacing:-.055em; line-height:1.08; }
h2 { font-size:20px; letter-spacing:-.035em; margin-bottom:5px; }
h3 { font-size:15px; margin-bottom:7px; }
.muted { color:var(--muted); }
.small { font-size:13px; }
.hero { background:var(--green); color:#f8fff8; border-radius:24px; padding:clamp(24px,4vw,44px); display:flex; justify-content:space-between; align-items:center; gap:22px; overflow:hidden; position:relative; }
.hero:after { content:""; position:absolute; width:240px; height:240px; border:1px solid #ffffff20; border-radius:50%; right:15%; top:-150px; box-shadow:0 0 0 30px #ffffff08,0 0 0 60px #ffffff06; }
.hero .eyebrow { color:var(--lime); }
.hero h1 { max-width:590px; }
.hero p { color:#d5e5dc; margin-bottom:0; }
.hero-actions { display:flex; gap:10px; flex-wrap:wrap; z-index:1; }
.btn { display:inline-flex; align-items:center; justify-content:center; gap:8px; padding:11px 16px; border:1px solid var(--line); border-radius:12px; background:#fff; color:var(--ink); font-weight:750; font-size:13px; transition:transform .15s,background .15s; }
.btn:hover { transform:translateY(-1px); }
.btn.primary { background:var(--lime); border-color:var(--lime); color:#193a2c; }
.btn.dark { background:var(--green); border-color:var(--green); color:#fff; }
.btn.ghost { background:transparent; }
.btn.danger { color:#a94734; }
.btn:disabled { opacity:.5; cursor:not-allowed; transform:none; }
.section-head { display:flex; justify-content:space-between; align-items:end; gap:16px; margin:30px 0 14px; }
.section-head h2 { margin:0; }
.grid { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:14px; }
.grid.two { grid-template-columns:repeat(2,minmax(0,1fr)); }
.card { background:#fff; border:1px solid var(--line); border-radius:18px; padding:18px; box-shadow:0 5px 16px #163c2610; }
.stat { min-height:116px; }
.stat strong { display:block; font-size:29px; letter-spacing:-.05em; margin:9px 0 3px; }
.stat span { color:var(--muted); font-size:13px; }
.session-card,.boulder-card,.hall-card { padding:0; overflow:hidden; }
.card-image { width:100%; height:175px; object-fit:cover; background:#e9efea; display:block; }
.card-content { padding:17px; }
.tags { display:flex; gap:7px; flex-wrap:wrap; margin:10px 0 14px; }
.tag { display:inline-flex; background:#eef4ed; color:var(--green); padding:4px 9px; border-radius:999px; font-size:11px; font-weight:750; }
.tag.grade { background:#fff2df; color:#83532c; }
.row { display:flex; align-items:center; justify-content:space-between; gap:12px; }
.empty { padding:26px; border:1px dashed #cbd6cc; background:#ffffff80; border-radius:16px; color:var(--muted); text-align:center; }
.empty .btn { margin-top:10px; }
.session-layout { display:grid; grid-template-columns:minmax(0,1fr) 320px; gap:18px; align-items:start; }
.timer-card { background:#173f31; color:#fff; border-radius:20px; padding:22px; position:sticky; top:20px; }
.timer { font-size:48px; line-height:1; font-variant-numeric:tabular-nums; letter-spacing:-.05em; margin:14px 0 16px; }
.timer-card .muted { color:#bfd1c5; }
.timer-card .btn { width:100%; }
.catalog-tools { display:flex; gap:10px; flex-wrap:wrap; margin:18px 0; }
.catalog-tools select,.field input,.field select,.field textarea,.search { width:100%; border:1px solid #dfe7df; background:#fff; border-radius:11px; padding:11px 12px; color:var(--ink); outline:none; }
.catalog-tools select { width:auto; min-width:190px; }
.field input:focus,.field select:focus,.field textarea:focus,.search:focus { border-color:#529473; box-shadow:0 0 0 3px #4f9c7020; }
.field label { display:block; margin-bottom:6px; font-size:12px; font-weight:750; }
.field { margin-bottom:14px; }
.field .check-row { display:flex; align-items:center; gap:9px; }
.field .check-row input { width:auto; }
.field textarea { min-height:82px; resize:vertical; }
.form-grid { display:grid; grid-template-columns:1fr 1fr; gap:0 12px; }
.form-grid .wide { grid-column:1/-1; }
.upload { display:flex; align-items:center; gap:14px; border:1px dashed #cad6cc; border-radius:13px; padding:12px; }
.upload img { width:76px; height:66px; object-fit:cover; border-radius:9px; background:#edf1ed; }
.upload input { border:0; padding:4px; }
.map { position:relative; overflow:hidden; border-radius:15px; background:#e9efea; min-height:100px; cursor:crosshair; }
.map img { width:100%; height:auto; display:block; }
.map-pin { position:absolute; transform:translate(-50%,-100%); background:var(--green); color:white; border:2px solid #fff; border-radius:99px 99px 99px 4px; padding:5px 9px; box-shadow:0 2px 8px #18382a55; font-size:11px; font-weight:800; white-space:nowrap; cursor:pointer; }
.map-pin.removed { width:28px; height:28px; padding:0; border-radius:50%; background:#8b9690; text-decoration:line-through; }
.tag.removed { background:#e9ecea; color:#65716a; }
.map-hint { padding:20px; text-align:center; color:var(--muted); }
.map-stage { margin-top:12px; }
.attempt-list { display:grid; gap:9px; }
.attempt { display:flex; align-items:center; justify-content:space-between; padding:10px 12px; border-radius:11px; background:#f6f8f5; gap:10px; font-size:13px; }
.success { color:#278153; font-weight:750; }
.fail { color:#b9694e; font-weight:750; }
.modal-backdrop { position:fixed; z-index:10; inset:0; background:#10251c88; display:grid; place-items:center; padding:16px; }
.modal { width:min(600px,100%); max-height:90vh; overflow:auto; background:#f8faf7; border-radius:22px; padding:24px; box-shadow:0 22px 70px #0003; }
.modal-head { display:flex; justify-content:space-between; gap:15px; margin-bottom:20px; }
.icon-btn { border:0; background:#e9efea; width:36px; height:36px; border-radius:50%; font-size:18px; color:var(--ink); }
.toast { position:fixed; bottom:22px; right:22px; z-index:20; padding:12px 16px; background:#193f31; color:white; border-radius:12px; box-shadow:0 8px 26px #0002; }
.toast.error { background:#9e4536; }
.loading { padding:60px 20px; text-align:center; color:var(--muted); }
@media(max-width:850px) { .grid {grid-template-columns:repeat(2,minmax(0,1fr));} .session-layout {grid-template-columns:1fr;} .timer-card {position:static;order:-1;} }
@media(max-width:600px) { .app {padding:16px 14px 36px;} header {align-items:flex-start; flex-direction:column; margin-bottom:20px;} .hero {align-items:flex-start; flex-direction:column;} .grid,.grid.two {grid-template-columns:1fr;} .form-grid {grid-template-columns:1fr;} .form-grid .wide {grid-column:auto;} .section-head {align-items:flex-start;} .timer {font-size:40px;} }
`;

const escapeHtml = (value) => String(value ?? "").replace(/[&<>"']/g, (char) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
})[char]);
const imageSrc = (value) => /^data:image\/(?:jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(value || "") ? value : "";
const makeId = () => globalThis.crypto?.randomUUID?.()
  || `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
const dateLabel = (value) => value ? new Date(value).toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" }) : "";
const timeLabel = (seconds) => `${String(Math.floor(seconds / 60)).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;

class BoulderTrackerPanel extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this.data = { sessions: [], boulders: [], halls: [] };
    this.page = "home";
    this.modal = null;
    this.loading = true;
    this.hallFilter = "";
    this.outdoorOnly = false;
    this.statusFilter = "active";
    this.showRemovedOnMap = false;
    this.searchTerm = "";
    this.draftImage = "";
    this.pinDraft = null;
    this.shadowRoot.addEventListener("click", (event) => this.onClick(event));
    this.shadowRoot.addEventListener("submit", (event) => this.onSubmit(event));
    this.shadowRoot.addEventListener("change", (event) => this.onChange(event));
    this.shadowRoot.addEventListener("input", (event) => this.onInput(event));
  }

  set hass(hass) {
    this._hass = hass;
    if (!this._loaded) {
      this._loaded = true;
      this.loadData();
    } else {
      this.updateHeader();
    }
  }

  async loadData() {
    this.render();
    try {
      const data = await this._hass.callApi("GET", "boulder_tracker/data");
      this.data = {
        sessions: Array.isArray(data.sessions) ? data.sessions : [],
        boulders: Array.isArray(data.boulders) ? data.boulders : [],
        halls: Array.isArray(data.halls) ? data.halls : [],
      };
    } catch (error) {
      this.loadError = error?.message || "Die Daten konnten nicht geladen werden.";
    }
    this.loading = false;
    this.render();
  }

  async saveData() {
    try {
      await this._hass.callApi("PUT", "boulder_tracker/data", this.data);
      this.toast("Gespeichert");
    } catch (error) {
      this.toast(error?.message || "Speichern fehlgeschlagen", true);
    }
  }

  toast(message, error = false) {
    this.shadowRoot.querySelector(".toast")?.remove();
    const node = document.createElement("div");
    node.className = `toast${error ? " error" : ""}`;
    node.textContent = message;
    this.shadowRoot.append(node);
    setTimeout(() => node.remove(), 3200);
  }

  activeSession() {
    return this.data.sessions.find((session) => !session.endedAt);
  }

  currentSession() {
    return this.data.sessions.find((session) => session.id === this.sessionId);
  }

  getBoulder(id) {
    return this.data.boulders.find((boulder) => boulder.id === id);
  }

  activeAttempt(session = this.currentSession()) {
    return session?.attempts?.find((attempt) => !attempt.endedAt);
  }

  nav() {
    const links = [["home", "Übersicht"], ["boulders", "Boulder"], ["halls", "Hallen"], ["sessions", "Sessions"]];
    return `<nav class="nav">${links.map(([id, title]) => `<button class="${this.page === id ? "active" : ""}" data-action="navigate" data-page="${id}">${title}</button>`).join("")}</nav>`;
  }

  header() {
    const user = this._hass?.user?.name || "Home Assistant";
    return `<header><div class="brand"><div class="mark">↗</div><div>Boulder<span style="color:#6e9a80">log</span></div></div>${this.nav()}<div class="user">👋 ${escapeHtml(user)}</div></header>`;
  }

  render() {
    if (!this.shadowRoot) return;
    const content = this.loading
      ? `<div class="loading">Dein Boulderlog wird geladen …</div>`
      : this.loadError
        ? `<div class="empty"><h2>Verbindung fehlgeschlagen</h2><p>${escapeHtml(this.loadError)}</p><button class="btn dark" data-action="retry">Erneut versuchen</button></div>`
        : this.page === "home" ? this.renderHome()
          : this.page === "boulders" ? this.renderBoulders()
            : this.page === "halls" ? this.renderHalls()
              : this.renderSessions();
    this.shadowRoot.innerHTML = `<style>${styles}</style><div class="app">${this.header()}<main>${content}</main></div>${this.modal ? this.renderModal() : ""}`;
    this.updateTimer();
  }

  renderHome() {
    const active = this.activeSession();
    const recent = [...this.data.sessions].sort((a, b) => b.startedAt.localeCompare(a.startedAt)).slice(0, 3);
    const sends = this.data.sessions.flatMap((session) => session.attempts || []).filter((attempt) => attempt.succeeded).length;
    return `<section class="hero"><div><div class="eyebrow">Dein persönliches Klettertagebuch</div><h1>${active ? "Bereit für den nächsten Zug?" : "Jeder Zug bringt dich weiter."}</h1><p>${active ? `Deine Session läuft seit ${dateLabel(active.startedAt)}.` : "Sammle deine Boulder, Sessions und kleinen Siege an einem Ort."}</p></div><div class="hero-actions">${active ? `<button class="btn primary" data-action="open-session" data-id="${escapeHtml(active.id)}">Session fortsetzen →</button>` : `<button class="btn primary" data-action="new-session">＋ Neue Session</button>`}<button class="btn ghost" style="border-color:#ffffff50;color:white" data-action="new-boulder">＋ Boulder anlegen</button></div></section>
      <div class="section-head"><h2>Dein Überblick</h2></div><section class="grid"><article class="card stat"><span>Sessions</span><strong>${this.data.sessions.length}</strong><span>Deine Klettertage</span></article><article class="card stat"><span>Boulder</span><strong>${this.data.boulders.length}</strong><span>In deiner Sammlung</span></article><article class="card stat"><span>Geschafft</span><strong>${sends}</strong><span>Erfolgreiche Versuche</span></article></section>
      <div class="section-head"><h2>Zuletzt geklettert</h2><button class="btn" data-action="navigate" data-page="sessions">Alle Sessions →</button></div>${recent.length ? `<section class="grid">${recent.map((session) => this.sessionCard(session)).join("")}</section>` : `<div class="empty"><h3>Dein erstes Kapitel wartet</h3><p>Starte eine Session und halte deine Versuche fest.</p><button class="btn dark" data-action="new-session">Session starten</button></div>`}`;
  }

  sessionCard(session) {
    const attempts = session.attempts || [];
    const sends = attempts.filter((attempt) => attempt.succeeded).length;
    return `<article class="card session-card"><div class="card-content"><div class="eyebrow">${session.endedAt ? "Session" : "Läuft gerade"}</div><h3>${escapeHtml(session.title || dateLabel(session.startedAt))}</h3><div class="muted small">${dateLabel(session.startedAt)} · ${attempts.length} ${attempts.length === 1 ? "Versuch" : "Versuche"}</div><div class="tags"><span class="tag">${sends} geschafft</span></div><button class="btn" data-action="open-session" data-id="${escapeHtml(session.id)}">${session.endedAt ? "Ansehen" : "Fortsetzen"} →</button></div></article>`;
  }

  renderSessions() {
    const sessions = [...this.data.sessions].sort((a, b) => b.startedAt.localeCompare(a.startedAt));
    return `<div class="row"><div><div class="eyebrow">Deine Klettertage</div><h1>Sessions</h1><p class="muted">Jeder Versuch zählt. Hier findest du deinen Verlauf.</p></div><button class="btn primary" data-action="new-session" ${this.activeSession() ? "disabled" : ""}>＋ Neue Session</button></div>${sessions.length ? `<section class="grid" style="margin-top:22px">${sessions.map((session) => this.sessionCard(session)).join("")}</section>` : `<div class="empty"><h2>Noch keine Sessions</h2><p>Starte deine erste Boulder-Session.</p><button class="btn dark" data-action="new-session">Session starten</button></div>`}${this.sessionId ? this.renderSessionDetail() : ""}`;
  }

  renderSessionDetail() {
    const session = this.currentSession();
    if (!session) return "";
    const attempts = session.attempts || [];
    const live = this.activeAttempt(session);
    const halls = this.data.halls;
    const selectedHall = halls.find((hall) => hall.id === this.hallFilter) || halls[0];
    return `<div class="section-head"><div><div class="eyebrow">${session.endedAt ? "Abgeschlossen" : "Aktive Session"}</div><h2>${escapeHtml(session.title || dateLabel(session.startedAt))}</h2></div>${!session.endedAt && !live ? `<button class="btn danger" data-action="end-session" data-id="${escapeHtml(session.id)}">Session beenden</button>` : ""}</div>
      <div class="session-layout"><div><div class="row"><h3>Boulder auswählen</h3><button class="btn" data-action="new-boulder">＋ Boulder zur Session hinzufügen</button></div>
      ${halls.length ? `<div class="catalog-tools"><select data-input="hall-filter"><option value="">Alle Hallen</option>${halls.map((hall) => `<option value="${escapeHtml(hall.id)}" ${selectedHall?.id === hall.id && this.hallFilter ? "selected" : ""}>${escapeHtml(hall.name)}</option>`).join("")}</select></div>${selectedHall ? this.mapView(selectedHall, true) : ""}` : ""}
      <section class="grid two" style="margin-top:15px">${this.filteredBoulders().map((boulder) => this.boulderCard(boulder, true)).join("")}</section>${this.filteredBoulders().length ? "" : `<div class="empty">Lege zuerst einen Boulder an oder füge eine Halle mit Lageplan hinzu.</div>`}
      <div class="section-head"><h3>Versuche · ${attempts.length}</h3></div><div class="attempt-list">${attempts.length ? attempts.map((attempt) => this.attemptRow(attempt)).join("") : `<div class="muted small">Deine Versuche erscheinen hier.</div>`}</div></div>
      <aside class="timer-card"><div class="eyebrow" style="color:var(--lime)">Dein Versuch</div>${live ? `<h2>${escapeHtml(this.getBoulder(live.boulderId)?.name || "Boulder")}</h2><div class="timer" id="timer">00:00</div><p class="muted">Kletterzeit läuft · Nimm dir den Moment.</p><button class="btn primary" data-action="stop-attempt" data-id="${escapeHtml(live.id)}">Stopp · Ergebnis eintragen</button>` : `<h2>${session.endedAt ? "Schöne Session!" : "Bereit?"}</h2><p class="muted">${session.endedAt ? "Deine Versuche sind gespeichert." : "Wähle einen Boulder aus der Liste oder dem Lageplan."}</p>${session.endedAt ? `<div class="timer">${attempts.filter((a) => a.succeeded).length} / ${attempts.length}</div>` : `<button class="btn primary" data-action="new-boulder">＋ Boulder hinzufügen</button>`}`}</aside></div>`;
  }

  attemptRow(attempt) {
    const boulder = this.getBoulder(attempt.boulderId);
    const duration = attempt.elapsedSeconds ?? Math.floor((new Date(attempt.endedAt || Date.now()) - new Date(attempt.startedAt)) / 1000);
    return `<div class="attempt"><span><strong>${escapeHtml(boulder?.name || "Boulder")}</strong><br><span class="muted">${timeLabel(Math.max(0, duration))} · ${dateLabel(attempt.startedAt)}</span></span><span class="${attempt.succeeded ? "success" : attempt.endedAt ? "fail" : "muted"}">${attempt.succeeded ? "Geschafft ✓" : attempt.endedAt ? "Nicht geschafft" : "Läuft …"}</span></div>`;
  }

  filteredBoulders() {
    return this.data.boulders.filter((boulder) =>
      (this.page === "sessions" ? !boulder.removedAt : this.statusFilter === "all"
        || (this.statusFilter === "removed" ? Boolean(boulder.removedAt) : !boulder.removedAt))
      && (this.outdoorOnly
        ? boulder.locationType === "outdoor"
        : !this.hallFilter || boulder.hallId === this.hallFilter)
      && (!this.searchTerm || `${boulder.name} ${boulder.grade} ${boulder.locationName}`.toLowerCase().includes(this.searchTerm.toLowerCase()))
    );
  }

  boulderCard(boulder, selectable = false) {
    const hall = this.data.halls.find((item) => item.id === boulder.hallId);
    const removed = Boolean(boulder.removedAt);
    return `<article class="card boulder-card">${imageSrc(boulder.image) ? `<img class="card-image" src="${imageSrc(boulder.image)}" alt="${escapeHtml(boulder.name)}">` : `<div class="card-image" style="display:grid;place-items:center;font-size:34px">🧗</div>`}<div class="card-content"><div class="row"><h3>${escapeHtml(boulder.name)}</h3><span class="tag grade">${escapeHtml(boulder.grade || "—")}</span></div><div class="muted small">${escapeHtml(hall?.name || boulder.locationName || "Ort nicht angegeben")}${boulder.locationType === "outdoor" ? " · Draußen" : ""}</div><div class="tags">${boulder.mapX != null ? `<span class="tag">📍 Am Lageplan</span>` : ""}${removed ? `<span class="tag removed">Abgebaut</span>` : ""}</div><div class="row"><button class="btn" data-action="${selectable ? "start-attempt" : "view-boulder"}" data-id="${escapeHtml(boulder.id)}">${selectable ? "Versuch starten →" : "Details ansehen →"}</button>${!selectable ? `<button class="btn ${removed ? "" : "danger"}" data-action="toggle-boulder-removed" data-id="${escapeHtml(boulder.id)}">${removed ? "Reaktivieren" : "Abgebaut"}</button>` : ""}</div></div></article>`;
  }

  renderBoulders() {
    return `<div class="row"><div><div class="eyebrow">Deine Sammlung</div><h1>Boulder</h1><p class="muted">Deine Projekte, Hallenboulder und Lieblingszüge.</p></div><button class="btn primary" data-action="new-boulder">＋ Boulder anlegen</button></div><div class="catalog-tools"><input class="search" data-input="search" placeholder="🔎  Boulder oder Ort suchen" value="${escapeHtml(this.searchTerm)}"><select data-input="hall-filter"><option value="">Alle Orte</option>${this.data.halls.map((hall) => `<option value="${escapeHtml(hall.id)}" ${this.hallFilter === hall.id ? "selected" : ""}>${escapeHtml(hall.name)}</option>`).join("")}<option value="__outdoor__">Draußen</option></select><select data-input="status-filter"><option value="active" ${this.statusFilter === "active" ? "selected" : ""}>Aktive Boulder</option><option value="removed" ${this.statusFilter === "removed" ? "selected" : ""}>Abgebaute Boulder</option><option value="all" ${this.statusFilter === "all" ? "selected" : ""}>Alle Boulder</option></select></div>${this.filteredBoulders().length ? `<section class="grid">${this.filteredBoulders().map((boulder) => this.boulderCard(boulder)).join("")}</section>` : `<div class="empty"><h2>${this.statusFilter === "removed" ? "Keine abgebauten Boulder" : "Hier ist noch Platz für deinen ersten Boulder"}</h2><p>${this.statusFilter === "removed" ? "Als abgebaut markierte Boulder erscheinen hier und bleiben in deiner Historie erhalten." : "Foto, Schwierigkeit und Ort hinzufügen – fertig."}</p><button class="btn dark" data-action="new-boulder">Boulder anlegen</button></div>`}`;
  }

  mapView(hall, selectable = false) {
    const creatingBoulder = this.modal?.type === "boulder";
    const hallBoulders = this.data.boulders.filter((boulder) => boulder.hallId === hall.id && boulder.mapX != null);
    const activeCount = hallBoulders.filter((boulder) => !boulder.removedAt).length;
    const pins = hallBoulders.filter((boulder) =>
      selectable || creatingBoulder ? !boulder.removedAt : !boulder.removedAt || this.showRemovedOnMap
    );
    const removedToggle = !selectable && !creatingBoulder && hallBoulders.some((boulder) => boulder.removedAt)
      ? `<button class="btn" data-action="toggle-map-removed">${this.showRemovedOnMap ? "Abgebaute ausblenden" : "Abgebaute einblenden"}</button>`
      : "";
    return `<div class="map-stage"><div class="row" style="margin-bottom:8px"><h3>${escapeHtml(hall.name)} · Lageplan</h3><div class="row"><span class="muted small">${activeCount} aktiv${hallBoulders.length > activeCount ? ` · ${hallBoulders.length - activeCount} abgebaut` : ""}</span>${removedToggle}</div></div><div class="map">${imageSrc(hall.mapImage) ? `<img src="${imageSrc(hall.mapImage)}" alt="Lageplan ${escapeHtml(hall.name)}">` : `<div class="map-hint">Noch kein Lageplan hinterlegt</div>`}${pins.map((boulder) => {
      const pin = `<span class="map-pin${boulder.removedAt ? " removed" : ""}" style="left:${Math.max(0, Math.min(100, boulder.mapX))}%;top:${Math.max(0, Math.min(100, boulder.mapY))}%" title="${escapeHtml(boulder.name)} · ${escapeHtml(boulder.grade)}">${escapeHtml(boulder.name)}</span>`;
      return creatingBoulder ? pin : `<button class="map-pin${boulder.removedAt ? " removed" : ""}" style="left:${Math.max(0, Math.min(100, boulder.mapX))}%;top:${Math.max(0, Math.min(100, boulder.mapY))}%" data-action="${selectable ? "start-attempt" : "view-boulder"}" data-id="${escapeHtml(boulder.id)}" title="${boulder.removedAt ? "Abgebaut · " : ""}${escapeHtml(boulder.name)} · ${escapeHtml(boulder.grade)}">${boulder.removedAt ? "×" : escapeHtml(boulder.name)}</button>`;
    }).join("")}</div></div>`;
  }

  renderHalls() {
    return `<div class="row"><div><div class="eyebrow">Deine Spots</div><h1>Hallen &amp; Felsen</h1><p class="muted">Lageplan hinzufügen und Boulder direkt auf der Wand markieren.</p></div><button class="btn primary" data-action="new-hall">＋ Halle hinzufügen</button></div>${this.data.halls.length ? `<section class="grid" style="margin-top:22px">${this.data.halls.map((hall) => `<article class="card hall-card">${imageSrc(hall.mapImage) ? `<img class="card-image" src="${imageSrc(hall.mapImage)}" alt="Lageplan ${escapeHtml(hall.name)}">` : `<div class="card-image" style="display:grid;place-items:center;font-size:32px">🧭</div>`}<div class="card-content"><h3>${escapeHtml(hall.name)}</h3><div class="muted small">${escapeHtml(hall.location || "Ort nicht angegeben")}</div>${this.mapView(hall)}<div class="row" style="margin-top:12px"><button class="btn" data-action="new-boulder" data-hall="${escapeHtml(hall.id)}">＋ Boulder am Plan markieren</button><button class="btn danger" data-action="delete-hall" data-id="${escapeHtml(hall.id)}">×</button></div></div></article>`).join("")}</section>` : `<div class="empty"><h2>Wo kletterst du?</h2><p>Lege eine Halle an und lade den Lageplan hoch, um deine Boulder auf der Karte zu markieren.</p><button class="btn dark" data-action="new-hall">Halle hinzufügen</button></div>`}<div class="section-head"><h2>Draußen klettern</h2></div><div class="card"><p class="muted">Felsen, Gebiete und Koordinaten kannst du direkt beim Anlegen eines Boulders eintragen.</p><button class="btn" data-action="new-boulder" data-outdoor="true">＋ Outdoor-Boulder anlegen</button></div>`;
  }

  renderModal() {
    const title = { session: "Neue Session", boulder: "Boulder anlegen", hall: "Halle hinzufügen", result: "Versuch beendet", details: "Boulder-Details" }[this.modal.type];
    let body = "";
    if (this.modal.type === "session") body = `<form data-form="session"><div class="field"><label for="session-title">Name (optional)</label><input id="session-title" name="title" placeholder="z. B. Feierabend-Bouldern"></div><p class="muted small">Die Session startet sofort. Du kannst direkt Boulder auswählen und deine Versuche tracken.</p><div class="row"><button class="btn" type="button" data-action="close-modal">Abbrechen</button><button class="btn primary" type="submit">Session starten →</button></div></form>`;
    if (this.modal.type === "hall") body = `<form data-form="hall"><div class="field"><label for="hall-name">Hallenname</label><input id="hall-name" name="name" required placeholder="z. B. Boulderwelt München Ost"></div><div class="field"><label for="hall-location">Adresse oder Ort</label><input id="hall-location" name="location" placeholder="Stadt, Straße oder Koordinaten"></div><div class="field"><label>Lageplan</label><div class="upload">${this.draftImage ? `<img src="${this.draftImage}" alt="Vorschau">` : `<div class="card-image" style="width:76px;height:66px;border-radius:9px;display:grid;place-items:center">🗺️</div>`}<input name="map" type="file" accept="image/*"></div><div class="muted small" style="margin-top:6px">Ein Handyfoto oder Bild des Lageplans genügt.</div></div><div class="row"><button class="btn" type="button" data-action="close-modal">Abbrechen</button><button class="btn primary" type="button" data-action="save-hall">Halle speichern</button></div></form>`;
    if (this.modal.type === "boulder") {
      const currentHall = this.modal.hallId || this.hallFilter || "";
      const hall = this.data.halls.find((item) => item.id === currentHall);
      body = `<form data-form="boulder"><div class="field"><label>Foto (optional)</label><div class="upload">${this.draftImage ? `<img src="${this.draftImage}" alt="Vorschau">` : `<div class="card-image" style="width:76px;height:66px;border-radius:9px;display:grid;place-items:center">📷</div>`}<input name="photo" type="file" accept="image/*"></div></div><div class="form-grid"><div class="field"><label for="boulder-name">Name</label><input id="boulder-name" name="name" required placeholder="z. B. Die grüne Kante"></div><div class="field"><label for="boulder-grade">Schwierigkeit</label><input id="boulder-grade" name="grade" placeholder="z. B. 6A, V4, 7"></div><div class="field"><label for="location-type">Ort</label><select name="locationType" id="location-type"><option value="hall" ${this.modal.outdoor ? "" : "selected"}>Halle</option><option value="outdoor" ${this.modal.outdoor ? "selected" : ""}>Draußen / Natur</option></select></div><div class="field"><label for="boulder-hall">Halle</label><select name="hallId" id="boulder-hall"><option value="">Halle auswählen</option>${this.data.halls.map((item) => `<option value="${escapeHtml(item.id)}" ${item.id === currentHall ? "selected" : ""}>${escapeHtml(item.name)}</option>`).join("")}</select></div><div class="field wide"><label for="boulder-location">Bereich, Felsname oder Adresse</label><input id="boulder-location" name="locationName" placeholder="z. B. Sektor Überhang oder Kochel"></div><div class="field"><label for="latitude">Breitengrad (optional)</label><input id="latitude" name="latitude" type="number" step="any" placeholder="47.3769"></div><div class="field"><label for="longitude">Längengrad (optional)</label><input id="longitude" name="longitude" type="number" step="any" placeholder="8.5417"></div></div>${this.modal.startInSession ? `<div class="field"><label class="check-row"><input name="startAfterSave" type="checkbox" checked><span>Nach dem Speichern direkt einen Versuch in dieser Session starten</span></label></div>` : ""}${hall ? `<div class="field"><label>Pin auf dem Lageplan setzen (optional)</label>${this.mapView(hall)}<div class="muted small" style="margin-top:6px">${this.pinDraft ? "Pinposition ausgewählt ✓" : "Auf den Lageplan tippen, um den Boulder zu markieren."}</div></div>` : ""}<div class="row"><button class="btn" type="button" data-action="close-modal">Abbrechen</button><button class="btn primary" type="submit">Boulder speichern</button></div></form>`;
    }
    if (this.modal.type === "result") {
      const attempt = this.modal.attempt;
      body = `<p class="muted">Wie lief der Versuch?</p><div class="grid two"><button class="btn primary" data-action="save-result" data-success="true" data-id="${escapeHtml(attempt.id)}">✓ Geschafft</button><button class="btn" data-action="save-result" data-success="false" data-id="${escapeHtml(attempt.id)}">Noch nicht – nächster Versuch</button></div>`;
    }
    if (this.modal.type === "details") {
      const boulder = this.getBoulder(this.modal.id);
      body = boulder ? `${imageSrc(boulder.image) ? `<img class="card-image" style="border-radius:14px;margin-bottom:16px" src="${imageSrc(boulder.image)}" alt="${escapeHtml(boulder.name)}">` : ""}<div class="tags"><span class="tag grade">${escapeHtml(boulder.grade || "Schwierigkeit offen")}</span><span class="tag">${escapeHtml(boulder.locationName || this.data.halls.find((h) => h.id === boulder.hallId)?.name || "Ort offen")}</span>${boulder.removedAt ? `<span class="tag removed">Abgebaut am ${dateLabel(boulder.removedAt)}</span>` : ""}</div>${boulder.latitude && boulder.longitude ? `<p class="muted small">📍 ${escapeHtml(boulder.latitude)}, ${escapeHtml(boulder.longitude)}</p>` : ""}<div class="row"><button class="btn" data-action="toggle-boulder-removed" data-id="${escapeHtml(boulder.id)}">${boulder.removedAt ? "Boulder reaktivieren" : "Als abgebaut markieren"}</button>${boulder.removedAt ? "" : `<button class="btn dark" data-action="start-attempt" data-id="${escapeHtml(boulder.id)}">Versuch starten →</button>`}</div>` : "";
    }
    return `<div class="modal-backdrop" data-action="backdrop"><section class="modal"><div class="modal-head"><div><div class="eyebrow">Boulderlog</div><h2>${title}</h2></div><button class="icon-btn" data-action="close-modal" aria-label="Schließen">×</button></div>${body}</section></div>`;
  }

  async onClick(event) {
    const button = event.target.closest("[data-action]");
    if (!button) {
      const map = event.target.closest(".map");
      if (map && this.modal?.type === "boulder") {
        const hallId = map.querySelector(".map-pin")?.dataset.hallId || this.modal.hallId || this.hallFilter || "";
        const rect = map.getBoundingClientRect();
        this.pinDraft = { hallId, x: (event.clientX - rect.left) / rect.width * 100, y: (event.clientY - rect.top) / rect.height * 100 };
        this.renderModalPreservingForm();
      }
      return;
    }
    event.preventDefault();
    const { action, id, page } = button.dataset;
    if (action === "backdrop" && event.target === button || action === "close-modal") { this.modal = null; this.draftImage = ""; this.render(); }
    else if (action === "navigate") { this.page = page; this.sessionId = null; this.modal = null; this.statusFilter = "active"; this.render(); }
    else if (action === "retry") { this.loading = true; this.loadError = null; this._loaded = false; this.loadData(); }
    else if (action === "new-session") this.startSession();
    else if (action === "open-session") { this.sessionId = id; this.page = "sessions"; this.statusFilter = "active"; this.hallFilter = ""; this.render(); }
    else if (action === "new-boulder") {
      const session = this.currentSession();
      this.modal = {
        type: "boulder",
        hallId: button.dataset.hall || "",
        outdoor: button.dataset.outdoor === "true",
        startInSession: this.page === "sessions" && session && !session.endedAt && !this.activeAttempt(session),
        sessionId: this.page === "sessions" && session && !session.endedAt ? session.id : null,
      };
      this.pinDraft = null; this.draftImage = ""; this.render();
    }
    else if (action === "new-hall") { this.modal = { type: "hall" }; this.draftImage = ""; this.render(); }
    else if (action === "save-hall") {
      const form = this.shadowRoot.querySelector('form[data-form="hall"]');
      if (form?.reportValidity()) {
        this.createHall(Object.fromEntries(new FormData(form).entries()));
      }
    }
    else if (action === "start-attempt") { this.modal = null; await this.startAttempt(id); }
    else if (action === "stop-attempt") {
      const session = this.currentSession();
      const attempt = session?.attempts?.find((item) => item.id === id);
      if (attempt) { attempt.endedAt = new Date().toISOString(); attempt.elapsedSeconds = Math.max(0, Math.floor((new Date(attempt.endedAt) - new Date(attempt.startedAt)) / 1000)); this.modal = { type: "result", attempt }; await this.saveData(); this.render(); }
    }
    else if (action === "save-result") {
      const session = this.currentSession();
      const attempt = session?.attempts?.find((item) => item.id === id);
      if (attempt) { attempt.succeeded = button.dataset.success === "true"; await this.saveData(); }
      this.modal = null; this.render();
    }
    else if (action === "end-session") {
      const session = this.data.sessions.find((item) => item.id === id);
      if (session && !this.activeAttempt(session)) { session.endedAt = new Date().toISOString(); await this.saveData(); this.render(); }
    }
    else if (action === "toggle-boulder-removed") await this.toggleBoulderRemoved(id);
    else if (action === "toggle-map-removed") { this.showRemovedOnMap = !this.showRemovedOnMap; this.render(); }
    else if (action === "delete-hall") {
      this.data.halls = this.data.halls.filter((item) => item.id !== id);
      this.data.boulders.forEach((item) => { if (item.hallId === id) item.hallId = ""; });
      await this.saveData(); this.render();
    }
    else if (action === "view-boulder") { this.modal = { type: "details", id }; this.render(); }
  }

  onChange(event) {
    const { input } = event.target.dataset;
    if (input === "hall-filter") { this.outdoorOnly = event.target.value === "__outdoor__"; this.hallFilter = this.outdoorOnly ? "" : event.target.value; this.render(); }
    if (input === "status-filter") { this.statusFilter = event.target.value; this.render(); }
    if (input === "search") { this.searchTerm = event.target.value; const position = event.target.selectionStart; this.render(); const next = this.shadowRoot.querySelector('[data-input="search"]'); next?.focus(); next?.setSelectionRange(position, position); }
    if (event.target.type === "file") this.readImage(event.target.files?.[0]);
    if (event.target.name === "hallId" && this.modal?.type === "boulder") { this.modal.hallId = event.target.value; this.pinDraft = null; this.renderModalPreservingForm(); }
    if (event.target.name === "locationType" && this.modal?.type === "boulder") { this.modal.outdoor = event.target.value === "outdoor"; this.renderModalPreservingForm(); }
  }

  onInput(event) {
    if (event.target.dataset.input === "search") {
      this.searchTerm = event.target.value;
      const position = event.target.selectionStart;
      this.render();
      const next = this.shadowRoot.querySelector('[data-input="search"]');
      next?.focus();
      next?.setSelectionRange(position, position);
    }
  }

  renderModalPreservingForm() {
    const form = this.shadowRoot.querySelector("form[data-form]");
    const values = form
      ? [...form.elements]
        .filter((element) => element.name && element.type !== "file")
        .map((element) => [element.name, element.type === "checkbox" ? element.checked : element.value])
      : [];
    this.render();
    for (const [name, value] of values) {
      const field = this.shadowRoot.querySelector(`[name="${name}"]`);
      if (field) {
        if (field.type === "checkbox") field.checked = value;
        else field.value = value;
      }
    }
  }

  async readImage(file) {
    if (!file) return;
    if (!file.type.startsWith("image/")) { this.toast("Bitte eine Bilddatei auswählen.", true); return; }
    try {
      const bitmap = await createImageBitmap(file);
      const scale = Math.min(1, 1500 / Math.max(bitmap.width, bitmap.height));
      const canvas = document.createElement("canvas");
      canvas.width = Math.round(bitmap.width * scale);
      canvas.height = Math.round(bitmap.height * scale);
      canvas.getContext("2d").drawImage(bitmap, 0, 0, canvas.width, canvas.height);
      bitmap.close();
      this.draftImage = await new Promise((resolve, reject) => canvas.toBlob((blob) => {
        if (!blob) return reject(new Error("Bild konnte nicht verarbeitet werden."));
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = () => reject(new Error("Bild konnte nicht gelesen werden."));
        reader.readAsDataURL(blob);
      }, "image/jpeg", .78));
      this.renderModalPreservingForm();
    } catch (error) {
      this.toast(error?.message || "Bild konnte nicht geladen werden.", true);
    }
  }

  onSubmit(event) {
    const form = event.target.closest("form[data-form]");
    if (!form) return;
    event.preventDefault();
    const values = Object.fromEntries(new FormData(form).entries());
    if (form.dataset.form === "session") this.createSession(values);
    if (form.dataset.form === "hall") this.createHall(values);
    if (form.dataset.form === "boulder") this.createBoulder(values);
  }

  async startSession() {
    if (this.activeSession()) { this.sessionId = this.activeSession().id; this.page = "sessions"; this.render(); return; }
    this.modal = { type: "session" }; this.render();
  }

  async createSession(values) {
    const session = { id: makeId(), title: String(values.title || "").trim(), startedAt: new Date().toISOString(), endedAt: null, attempts: [] };
    this.data.sessions.push(session);
    this.sessionId = session.id; this.page = "sessions"; this.modal = null;
    await this.saveData(); this.render();
  }

  async createHall(values) {
    const name = String(values.name || "").trim();
    if (!name) { this.toast("Bitte gib der Halle einen Namen.", true); return; }
    const hall = { id: makeId(), name, location: String(values.location || "").trim(), mapImage: this.draftImage };
    this.data.halls.push(hall);
    this.hallFilter = hall.id; this.modal = null; this.draftImage = "";
    await this.saveData(); this.render();
  }

  async createBoulder(values) {
    const locationType = values.locationType === "outdoor" ? "outdoor" : "hall";
    const name = String(values.name || "").trim();
    if (!name) { this.toast("Bitte gib dem Boulder einen Namen.", true); return; }
    const boulder = {
      id: makeId(), name, grade: String(values.grade || "").trim(),
      locationType, hallId: locationType === "hall" ? String(values.hallId || "") : "",
      locationName: String(values.locationName || "").trim(), latitude: values.latitude || "",
      longitude: values.longitude || "", image: this.draftImage,
    };
    if (this.pinDraft && locationType === "hall" && this.pinDraft.hallId === boulder.hallId) {
      boulder.mapX = this.pinDraft.x; boulder.mapY = this.pinDraft.y;
    }
    this.data.boulders.push(boulder);
    const startAfterSave = values.startAfterSave === "on";
    const session = this.data.sessions.find((item) => item.id === this.modal?.sessionId);
    if (startAfterSave && session && !session.endedAt && !this.activeAttempt(session)) {
      session.attempts ||= [];
      session.attempts.push({ id: makeId(), boulderId: boulder.id, startedAt: new Date().toISOString(), endedAt: null, succeeded: null });
      this.sessionId = session.id;
      this.page = "sessions";
    } else if (startAfterSave) {
      this.toast("Der Boulder wurde gespeichert, aber die Session ist nicht mehr verfügbar. Starte den Versuch aus der Session heraus.", true);
    }
    this.modal = null; this.draftImage = ""; this.pinDraft = null;
    await this.saveData(); this.render();
  }

  async startAttempt(boulderId) {
    const boulder = this.getBoulder(boulderId);
    if (!boulder || boulder.removedAt) { this.toast("Dieser Boulder ist als abgebaut markiert.", true); return; }
    const session = this.currentSession() || this.activeSession();
    if (!session || session.endedAt) { this.toast("Starte zuerst eine Session.", true); return; }
    if (this.activeAttempt(session)) { this.toast("Beende erst deinen laufenden Versuch.", true); return; }
    session.attempts ||= [];
    session.attempts.push({ id: makeId(), boulderId, startedAt: new Date().toISOString(), endedAt: null, succeeded: null });
    this.sessionId = session.id; this.page = "sessions";
    await this.saveData(); this.render();
  }

  async toggleBoulderRemoved(boulderId) {
    const boulder = this.getBoulder(boulderId);
    if (!boulder) return;
    if (boulder.removedAt) delete boulder.removedAt;
    else boulder.removedAt = new Date().toISOString();
    await this.saveData();
    this.render();
  }

  updateHeader() {
    const user = this.shadowRoot.querySelector(".user");
    if (user) user.textContent = `👋 ${this._hass?.user?.name || "Home Assistant"}`;
  }

  updateTimer() {
    const timer = this.shadowRoot.querySelector("#timer");
    const attempt = this.activeAttempt();
    if (timer && attempt) {
      const elapsed = Math.max(0, Math.floor((Date.now() - new Date(attempt.startedAt)) / 1000));
      timer.textContent = timeLabel(elapsed);
      clearTimeout(this.timerTimeout);
      this.timerTimeout = setTimeout(() => this.updateTimer(), 1000);
    } else {
      clearTimeout(this.timerTimeout);
    }
  }
}

customElements.define("boulder-tracker-panel", BoulderTrackerPanel);
