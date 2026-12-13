const styles = `
:host { --ink:#172b25; --muted:#718078; --line:#e7ece8; --paper:#f6f8f5; --green:#245c47; --lime:#c6f36b; display:block; min-height:100vh; color:var(--ink); font:15px/1.5 var(--paper-font-body1_-_font-family,Inter,system-ui,sans-serif); background:var(--paper); }
* { box-sizing:border-box; }
button,input { font:inherit; }
button { cursor:pointer; }
.app { min-height:100vh; padding:24px clamp(16px,4vw,56px) 56px; max-width:1200px; margin:auto; }
header,.row { display:flex; align-items:center; justify-content:space-between; gap:14px; }
header { margin-bottom:30px; }
.brand { display:flex; align-items:center; gap:12px; font-size:17px; font-weight:800; letter-spacing:-.03em; }
.mark { width:42px; height:42px; display:grid; place-items:center; background:var(--lime); border-radius:14px; color:var(--green); font-size:21px; }
.user,.muted { color:var(--muted); }
.user,.small { font-size:13px; }
.nav { display:flex; gap:8px; overflow:auto; padding:4px; background:#edf1ed; border-radius:14px; }
.nav button { border:0; border-radius:10px; padding:9px 14px; color:var(--muted); background:transparent; white-space:nowrap; font-size:13px; font-weight:700; }
.nav button.active { background:#fff; color:var(--green); box-shadow:0 2px 8px #18382a0d; }
main { margin-top:28px; }
.eyebrow { color:var(--green); font-size:11px; font-weight:800; letter-spacing:.12em; text-transform:uppercase; }
h1,h2,h3,p { margin-top:0; }
h1 { margin:7px 0 10px; font-size:clamp(28px,4vw,42px); letter-spacing:-.055em; line-height:1.08; }
h2 { font-size:20px; letter-spacing:-.035em; margin-bottom:5px; }
h3 { font-size:15px; margin-bottom:7px; }
.hero { background:var(--green); color:#f8fff8; border-radius:24px; padding:clamp(24px,4vw,44px); display:flex; justify-content:space-between; align-items:center; gap:22px; }
.hero .eyebrow { color:var(--lime); }
.hero h1 { max-width:590px; }
.hero p { color:#d5e5dc; margin-bottom:0; }
.hero-actions { display:flex; gap:10px; flex-wrap:wrap; }
.btn { display:inline-flex; align-items:center; justify-content:center; gap:8px; padding:11px 16px; border:1px solid var(--line); border-radius:12px; background:#fff; color:var(--ink); font-weight:750; font-size:13px; }
.btn.primary { background:var(--lime); border-color:var(--lime); color:#193a2c; }
.btn.dark { background:var(--green); border-color:var(--green); color:#fff; }
.btn.danger { color:#a94734; }
.btn:disabled { opacity:.5; cursor:not-allowed; }
.section-head { display:flex; justify-content:space-between; align-items:end; gap:16px; margin:30px 0 14px; }
.section-head h2 { margin:0; }
.grid { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:14px; }
.grid.two { grid-template-columns:repeat(2,minmax(0,1fr)); }
.card { background:#fff; border:1px solid var(--line); border-radius:18px; padding:18px; box-shadow:0 5px 16px #163c2610; }
.session-card,.boulder-card { padding:0; overflow:hidden; }
.card-content { padding:17px; }
.stat { min-height:116px; }
.stat strong { display:block; font-size:29px; letter-spacing:-.05em; margin:9px 0 3px; }
.stat span { color:var(--muted); font-size:13px; }
.tags { display:flex; gap:7px; flex-wrap:wrap; margin:10px 0 14px; }
.tag { display:inline-flex; background:#eef4ed; color:var(--green); padding:4px 9px; border-radius:999px; font-size:11px; font-weight:750; }
.tag.score { background:#fff2df; color:#83532c; }
.empty { padding:26px; border:1px dashed #cbd6cc; background:#ffffff80; border-radius:16px; color:var(--muted); text-align:center; }
.empty .btn { margin-top:10px; }
.session-layout { display:grid; grid-template-columns:minmax(0,1fr) 300px; gap:18px; align-items:start; }
.timer-card { background:#173f31; color:#fff; border-radius:20px; padding:22px; position:sticky; top:20px; }
.timer { font-size:48px; line-height:1; font-variant-numeric:tabular-nums; letter-spacing:-.05em; margin:14px 0 16px; }
.timer-card .muted { color:#bfd1c5; }
.timer-card .btn { width:100%; }
.stat-grid { display:grid; grid-template-columns:repeat(4,minmax(0,1fr)); gap:10px; margin:18px 0 24px; }
.stat-grid .card { padding:14px; }
.stat-grid strong { display:block; font-size:22px; letter-spacing:-.04em; }
.chart { display:grid; gap:11px; }
.chart-row { display:grid; grid-template-columns:minmax(90px,1fr) minmax(90px,3fr) auto; gap:12px; align-items:center; }
.chart-label { overflow:hidden; text-overflow:ellipsis; white-space:nowrap; font-size:13px; }
.chart-track { height:12px; border-radius:99px; overflow:hidden; background:#edf1ed; }
.chart-fill { height:100%; min-width:2px; border-radius:inherit; background:#68a27f; }
.chart-value { text-align:right; font-size:12px; font-weight:750; white-space:nowrap; }
.attempt-list { display:grid; gap:9px; }
.attempt { display:flex; align-items:center; justify-content:space-between; padding:10px 12px; border-radius:11px; background:#f6f8f5; gap:10px; font-size:13px; }
.success { color:#278153; font-weight:750; }
.fail { color:#b9694e; font-weight:750; }
.form-grid { display:grid; grid-template-columns:1fr 1fr; gap:0 12px; }
.field { margin-bottom:14px; }
.field label { display:block; margin-bottom:6px; font-size:12px; font-weight:750; }
.field input { width:100%; border:1px solid #dfe7df; background:#fff; border-radius:11px; padding:11px 12px; color:var(--ink); outline:none; }
.field input:focus { border-color:#529473; box-shadow:0 0 0 3px #4f9c7020; }
.modal-backdrop { position:fixed; z-index:10; inset:0; background:#10251c88; display:grid; place-items:center; padding:16px; }
.modal { width:min(520px,100%); max-height:90vh; overflow:auto; background:#f8faf7; border-radius:22px; padding:24px; box-shadow:0 22px 70px #0003; }
.modal-head { display:flex; justify-content:space-between; gap:15px; margin-bottom:20px; }
.icon-btn { border:0; background:#e9efea; width:36px; height:36px; border-radius:50%; font-size:18px; color:var(--ink); }
.toast { position:fixed; bottom:22px; right:22px; z-index:20; padding:12px 16px; background:#193f31; color:white; border-radius:12px; box-shadow:0 8px 26px #0002; }
.toast.error { background:#9e4536; }
.loading { padding:60px 20px; text-align:center; color:var(--muted); }
@media(max-width:850px) { .grid {grid-template-columns:repeat(2,minmax(0,1fr));} .session-layout {grid-template-columns:1fr;} .timer-card {position:static;order:-1;} }
@media(max-width:600px) { .app {padding:16px 14px 36px;} header {align-items:flex-start; flex-direction:column; margin-bottom:20px;} .hero {align-items:flex-start; flex-direction:column;} .grid,.grid.two {grid-template-columns:1fr;} .form-grid,.stat-grid {grid-template-columns:repeat(2,minmax(0,1fr));} .section-head {align-items:flex-start;} .timer {font-size:40px;} .chart-row {grid-template-columns:minmax(70px,1fr) minmax(50px,2fr) auto;gap:8px;} }
`;

const escapeHtml = (value) => String(value ?? "").replace(/[&<>"']/g, (char) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
})[char]);
const makeId = () => globalThis.crypto?.randomUUID?.()
  || `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
const dateLabel = (value) => value
  ? new Date(value).toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" })
  : "";
const timeLabel = (seconds) => {
  const total = Math.max(0, Math.floor(seconds || 0));
  const hours = Math.floor(total / 3600);
  const minutes = Math.floor((total % 3600) / 60);
  const remainder = total % 60;
  return hours
    ? `${hours}:${String(minutes).padStart(2, "0")}:${String(remainder).padStart(2, "0")}`
    : `${String(minutes).padStart(2, "0")}:${String(remainder).padStart(2, "0")}`;
};

class BoulderTrackerPanel extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this.data = { sessions: [] };
    this.page = "home";
    this.sessionId = null;
    this.modal = null;
    this.loading = true;
    this.shadowRoot.addEventListener("click", (event) => this.onClick(event));
    this.shadowRoot.addEventListener("submit", (event) => this.onSubmit(event));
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

  normalizeData(payload) {
    const legacyBoulders = Array.isArray(payload.boulders) ? payload.boulders : [];
    const sessions = (Array.isArray(payload.sessions) ? payload.sessions : []).map((session) => {
      const attempts = Array.isArray(session.attempts) ? session.attempts : [];
      const boulders = Array.isArray(session.boulders) ? [...session.boulders] : [];
      const ids = new Set(boulders.map((boulder) => boulder.id));
      for (const oldBoulder of legacyBoulders) {
        if (attempts.some((attempt) => attempt.boulderId === oldBoulder.id) && !ids.has(oldBoulder.id)) {
          boulders.push({
            id: oldBoulder.id,
            name: oldBoulder.name || "Boulder",
            score: oldBoulder.score ?? oldBoulder.grade ?? "",
          });
          ids.add(oldBoulder.id);
        }
      }
      return { ...session, boulders, attempts };
    });
    const usedIds = new Set(sessions.flatMap((session) => session.boulders.map((boulder) => boulder.id)));
    return {
      sessions,
      boulders: legacyBoulders.filter((boulder) => !usedIds.has(boulder.id)),
      halls: Array.isArray(payload.halls) ? payload.halls : [],
    };
  }

  async loadData() {
    this.render();
    try {
      const data = await this._hass.callApi("GET", "boulder_tracker/data");
      this.data = this.normalizeData(data || {});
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

  activeAttempt(session = this.currentSession()) {
    return session?.attempts?.find((attempt) => !attempt.endedAt);
  }

  getBoulder(id, session = this.currentSession()) {
    return session?.boulders?.find((boulder) => boulder.id === id)
      || this.data.sessions.flatMap((item) => item.boulders || []).find((boulder) => boulder.id === id);
  }

  allBoulders() {
    return this.data.sessions.flatMap((session) => session.boulders || []);
  }

  allAttempts() {
    return this.data.sessions.flatMap((session) => session.attempts || []);
  }

  sessionStats(session) {
    const attempts = session.attempts || [];
    const finished = attempts.filter((attempt) => attempt.endedAt && attempt.succeeded !== null && attempt.succeeded !== undefined);
    const sends = finished.filter((attempt) => attempt.succeeded).length;
    const timed = attempts.filter((attempt) => attempt.elapsedSeconds != null);
    const totalSeconds = timed.reduce((total, attempt) => total + attempt.elapsedSeconds, 0);
    return {
      boulders: (session.boulders || []).length,
      attempts: attempts.length,
      sends,
      finished: finished.length,
      successRate: finished.length ? Math.round(sends / finished.length * 100) : 0,
      totalSeconds,
      averageSeconds: timed.length ? Math.round(totalSeconds / timed.length) : 0,
    };
  }

  accountStats() {
    const attempts = this.allAttempts();
    const finished = attempts.filter((attempt) => attempt.endedAt && attempt.succeeded !== null && attempt.succeeded !== undefined);
    const sends = finished.filter((attempt) => attempt.succeeded).length;
    return {
      sessions: this.data.sessions.length,
      boulders: this.allBoulders().length,
      attempts: attempts.length,
      sends,
      successRate: finished.length ? Math.round(sends / finished.length * 100) : 0,
    };
  }

  nav() {
    const links = [["home", "Übersicht"], ["sessions", "Sessions"], ["statistics", "Statistik"]];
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
          : this.page === "sessions" ? this.renderSessions()
            : this.renderStatistics();
    this.shadowRoot.innerHTML = `<style>${styles}</style><div class="app">${this.header()}<main>${content}</main></div>${this.modal ? this.renderModal() : ""}`;
    this.updateTimer();
  }

  statCard(label, value, detail) {
    return `<article class="card stat"><span>${label}</span><strong>${value}</strong><span>${detail}</span></article>`;
  }

  renderHome() {
    const active = this.activeSession();
    const recent = [...this.data.sessions].sort((a, b) => b.startedAt.localeCompare(a.startedAt)).slice(0, 3);
    const stats = this.accountStats();
    return `<section class="hero"><div><div class="eyebrow">Dein persönliches Klettertagebuch</div><h1>${active ? "Bereit für den nächsten Zug?" : "Jeder Zug bringt dich weiter."}</h1><p>${active ? `Deine Session läuft seit ${dateLabel(active.startedAt)}.` : "Starte eine Session und halte Boulder, Versuche und Fortschritte fest."}</p></div><div class="hero-actions">${active ? `<button class="btn primary" data-action="open-session" data-id="${escapeHtml(active.id)}">Session fortsetzen →</button>` : `<button class="btn primary" data-action="new-session">＋ Neue Session</button>`}</div></section>
      <div class="section-head"><h2>Dein Überblick</h2><button class="btn" data-action="navigate" data-page="statistics">Statistik ansehen →</button></div><section class="grid">${this.statCard("Sessions", stats.sessions, "Klettertage")}${this.statCard("Boulder", stats.boulders, "in deinen Sessions")}${this.statCard("Versuche", stats.attempts, "insgesamt")}${this.statCard("Geschafft", stats.sends, `${stats.successRate}% Erfolgsquote`)}</section>
      <div class="section-head"><h2>Zuletzt geklettert</h2><button class="btn" data-action="navigate" data-page="sessions">Alle Sessions →</button></div>${recent.length ? `<section class="grid">${recent.map((session) => this.sessionCard(session)).join("")}</section>` : `<div class="empty"><h3>Dein erstes Kapitel wartet</h3><p>Starte eine Session und lege darin deine Boulder an.</p><button class="btn dark" data-action="new-session">Session starten</button></div>`}`;
  }

  sessionCard(session) {
    const stats = this.sessionStats(session);
    return `<article class="card session-card"><div class="card-content"><div class="eyebrow">${session.endedAt ? "Session" : "Läuft gerade"}</div><h3>${escapeHtml(session.title || dateLabel(session.startedAt))}</h3><div class="muted small">${dateLabel(session.startedAt)} · ${stats.boulders} Boulder · ${stats.attempts} Versuche</div><div class="tags"><span class="tag">${stats.sends} geschafft</span><span class="tag">${timeLabel(stats.totalSeconds)} Kletterzeit</span></div><div class="row"><button class="btn" data-action="open-session" data-id="${escapeHtml(session.id)}">${session.endedAt ? "Ansehen" : "Fortsetzen"} →</button><button class="btn danger" data-action="delete-session" data-id="${escapeHtml(session.id)}">Löschen</button></div></div></article>`;
  }

  renderSessions() {
    const sessions = [...this.data.sessions].sort((a, b) => b.startedAt.localeCompare(a.startedAt));
    const active = this.activeSession();
    return `<div class="row"><div><div class="eyebrow">Deine Klettertage</div><h1>Sessions</h1><p class="muted">Boulder, Versuche und Ergebnisse pro Session.</p></div><button class="btn primary" data-action="new-session">${active ? "Aktive Session öffnen →" : "＋ Neue Session"}</button></div>${sessions.length ? `<section class="grid" style="margin-top:22px">${sessions.map((session) => this.sessionCard(session)).join("")}</section>` : `<div class="empty"><h2>Noch keine Sessions</h2><p>Starte deine erste Boulder-Session.</p><button class="btn dark" data-action="new-session">Session starten</button></div>`}${this.sessionId ? this.renderSessionDetail() : ""}`;
  }

  renderSessionDetail() {
    const session = this.currentSession();
    if (!session) return "";
    const stats = this.sessionStats(session);
    const live = this.activeAttempt(session);
    const boulders = session.boulders || [];
    const chart = boulders.map((boulder) => {
      const attempts = (session.attempts || []).filter((item) => item.boulderId === boulder.id);
      return { label: boulder.name, value: attempts.length, detail: `${attempts.filter((item) => item.succeeded).length} geschafft` };
    });
    return `<div class="section-head"><div><div class="eyebrow">${session.endedAt ? "Abgeschlossen" : "Aktive Session"}</div><h2>${escapeHtml(session.title || dateLabel(session.startedAt))}</h2></div><div class="hero-actions">${!session.endedAt ? `<button class="btn" data-action="new-boulder">＋ Boulder anlegen</button>${!live ? `<button class="btn danger" data-action="end-session" data-id="${escapeHtml(session.id)}">Session beenden</button>` : ""}` : ""}<button class="btn danger" data-action="delete-session" data-id="${escapeHtml(session.id)}">Session löschen</button></div></div>
      <section class="stat-grid">${this.statCard("Boulder", stats.boulders, "in dieser Session")}${this.statCard("Versuche", stats.attempts, "insgesamt")}${this.statCard("Geschafft", stats.sends, `${stats.successRate}% Erfolgsquote`) }${this.statCard("Kletterzeit", timeLabel(stats.totalSeconds), `${timeLabel(stats.averageSeconds)} im Schnitt`)}</section>
      <div class="session-layout"><div><div class="section-head"><h3>Boulder dieser Session</h3></div>${boulders.length ? `<section class="grid two">${boulders.map((boulder) => this.boulderCard(boulder, session)).join("")}</section>` : `<div class="empty"><p>Lege den ersten Boulder für diese Session an.</p>${!session.endedAt ? `<button class="btn dark" data-action="new-boulder">＋ Boulder anlegen</button>` : ""}</div>`}
      <div class="section-head"><h3>Versuche · ${stats.attempts}</h3></div><div class="attempt-list">${stats.attempts ? session.attempts.map((attempt) => this.attemptRow(attempt, session)).join("") : `<div class="muted small">Deine Versuche erscheinen hier.</div>`}</div>
      <div class="section-head"><h3>Versuche pro Boulder</h3></div><div class="card">${this.barChart(chart, "Noch keine Versuche in dieser Session.")}</div></div>
      <aside class="timer-card"><div class="eyebrow" style="color:var(--lime)">Dein Versuch</div>${live ? `<h2>${escapeHtml(this.getBoulder(live.boulderId, session)?.name || "Boulder")}</h2><div class="timer" id="timer">00:00</div><p class="muted">Kletterzeit läuft.</p><button class="btn primary" data-action="stop-attempt" data-id="${escapeHtml(live.id)}">Stopp · Ergebnis eintragen</button>` : `<h2>${session.endedAt ? "Schöne Session!" : "Bereit?"}</h2><p class="muted">${session.endedAt ? "Deine Versuche sind gespeichert." : "Wähle einen Boulder aus, um den Timer zu starten."}</p>${session.endedAt ? `<div class="timer">${stats.sends} / ${stats.finished}</div>` : ""}`}</aside></div>`;
  }

  boulderCard(boulder, session) {
    const attempts = (session.attempts || []).filter((item) => item.boulderId === boulder.id);
    const sends = attempts.filter((item) => item.succeeded).length;
    const action = session.endedAt ? "" : `<button class="btn dark" data-action="start-attempt" data-id="${escapeHtml(boulder.id)}">Versuch starten →</button>`;
    return `<article class="card boulder-card"><div class="card-content"><div class="row"><h3>${escapeHtml(boulder.name)}</h3><span class="tag score">Score ${escapeHtml(boulder.score)}</span></div><div class="muted small">${attempts.length} ${attempts.length === 1 ? "Versuch" : "Versuche"} · ${sends} geschafft</div><div class="row">${action}<button class="btn danger" data-action="delete-boulder" data-id="${escapeHtml(boulder.id)}" data-session-id="${escapeHtml(session.id)}">Löschen</button></div></div></article>`;
  }

  attemptRow(attempt, session) {
    const boulder = this.getBoulder(attempt.boulderId, session);
    const duration = attempt.elapsedSeconds ?? Math.floor((new Date(attempt.endedAt || Date.now()) - new Date(attempt.startedAt)) / 1000);
    return `<div class="attempt"><span><strong>${escapeHtml(boulder?.name || "Boulder")}</strong><br><span class="muted">${timeLabel(duration)} · ${dateLabel(attempt.startedAt)}</span></span><span class="${attempt.succeeded ? "success" : attempt.endedAt ? "fail" : "muted"}">${attempt.succeeded ? "Geschafft ✓" : attempt.endedAt ? "Nicht geschafft" : "Läuft …"}</span><button class="btn danger" data-action="delete-attempt" data-id="${escapeHtml(attempt.id)}" data-session-id="${escapeHtml(session.id)}">Löschen</button></div>`;
  }

  barChart(rows, emptyMessage) {
    if (!rows.length) return `<div class="muted small">${emptyMessage}</div>`;
    const max = Math.max(1, ...rows.map((row) => row.value));
    return `<div class="chart">${rows.map((row) => `<div class="chart-row"><span class="chart-label" title="${escapeHtml(row.label)}">${escapeHtml(row.label)}</span><div class="chart-track"><div class="chart-fill" style="width:${Math.max(row.value ? 3 : 0, row.value / max * 100)}%"></div></div><span class="chart-value">${row.value}${row.detail ? ` · ${escapeHtml(row.detail)}` : ""}</span></div>`).join("")}</div>`;
  }

  renderStatistics() {
    const stats = this.accountStats();
    const sessions = [...this.data.sessions].sort((a, b) => a.startedAt.localeCompare(b.startedAt)).slice(-8);
    const sessionChart = sessions.map((session) => {
      const result = this.sessionStats(session);
      return { label: dateLabel(session.startedAt), value: result.attempts, detail: `${result.sends} geschafft` };
    });
    const scoreCounts = new Map();
    for (const boulder of this.allBoulders()) {
      const score = String(boulder.score ?? "").trim() || "Ohne Score";
      scoreCounts.set(score, (scoreCounts.get(score) || 0) + 1);
    }
    const scores = [...scoreCounts.entries()]
      .sort(([a], [b]) => Number(a) - Number(b))
      .map(([label, value]) => ({ label: `Score ${label}`, value }));
    return `<div><div class="eyebrow">Dein Fortschritt</div><h1>Statistik</h1><p class="muted">Deine Zahlen über alle Sessions hinweg.</p></div><section class="grid" style="margin-top:20px">${this.statCard("Sessions", stats.sessions, "Klettertage")}${this.statCard("Boulder", stats.boulders, "angelegt")}${this.statCard("Versuche", stats.attempts, "insgesamt")}${this.statCard("Geschafft", stats.sends, `${stats.successRate}% Erfolgsquote`)}</section><section class="grid two"><article class="card"><h2>Versuche pro Session</h2><p class="muted small">Die letzten ${sessionChart.length} Sessions</p>${this.barChart(sessionChart, "Starte eine Session, um deine Statistik aufzubauen.")}</article><article class="card"><h2>Boulder nach Score</h2><p class="muted small">Anzahl je Schwierigkeitsstufe</p>${this.barChart(scores, "Lege Boulder mit ihrem Boulderwelt-Score an.")}</article></section>`;
  }

  renderModal() {
    let title;
    let body;
    if (this.modal.type === "session") {
      title = "Neue Session";
      body = `<form data-form="session"><div class="field"><label for="session-title">Name (optional)</label><input id="session-title" name="title" placeholder="z. B. Feierabend-Bouldern"></div><p class="muted small">Du kannst nach dem Start Boulder und ihren Boulderwelt-Score hinzufügen.</p><div class="row"><button class="btn" type="button" data-action="close-modal">Abbrechen</button><button class="btn primary" type="button" data-action="save-session">Session starten →</button></div></form>`;
    } else if (this.modal.type === "boulder") {
      title = "Boulder für Session anlegen";
      body = `<form data-form="boulder"><div class="field"><label for="boulder-name">Bouldername</label><input id="boulder-name" name="name" required placeholder="z. B. Grüne Platte"></div><div class="field"><label for="boulder-score">Boulderwelt-Score</label><input id="boulder-score" name="score" type="number" min="0" step="any" required placeholder="z. B. 5"></div><div class="row"><button class="btn" type="button" data-action="close-modal">Abbrechen</button><button class="btn primary" type="button" data-action="save-boulder">Boulder speichern</button></div></form>`;
    } else if (this.modal.type === "result") {
      title = "Versuch beendet";
      const attempt = this.modal.attempt;
      body = `<p class="muted">Wie lief der Versuch?</p><div class="grid two"><button class="btn primary" data-action="save-result" data-success="true" data-id="${escapeHtml(attempt.id)}">✓ Geschafft</button><button class="btn" data-action="save-result" data-success="false" data-id="${escapeHtml(attempt.id)}">Noch nicht – nächster Versuch</button></div>`;
    } else {
      title = "Eintrag löschen?";
      const descriptions = {
        session: "Die Session und alle zugehörigen Boulder und Versuche werden endgültig gelöscht.",
        boulder: "Der Boulder und alle zugehörigen Versuche werden endgültig gelöscht.",
        attempt: "Dieser Versuch wird endgültig gelöscht.",
      };
      body = `<p class="muted">${descriptions[this.modal.kind]}</p><div class="row"><button class="btn" data-action="close-modal">Abbrechen</button><button class="btn danger" data-action="confirm-delete">Endgültig löschen</button></div>`;
    }
    return `<div class="modal-backdrop" data-action="backdrop"><section class="modal"><div class="modal-head"><div><div class="eyebrow">Boulderlog</div><h2>${title}</h2></div><button class="icon-btn" data-action="close-modal" aria-label="Schließen">×</button></div>${body}</section></div>`;
  }

  async onClick(event) {
    const path = event.composedPath?.() || [];
    const button = path.find((node) => node?.matches?.("[data-action]"))
      || event.target?.closest?.("[data-action]");
    if (!button) return;
    event.preventDefault();
    const { action, id, page } = button.dataset;
    if ((action === "backdrop" && (path[0] === button || event.target === button)) || action === "close-modal") {
      this.modal = null; this.render();
    } else if (action === "navigate") {
      this.page = page; this.sessionId = null; this.modal = null; this.render();
    } else if (action === "retry") {
      this.loading = true; this.loadError = null; this._loaded = false; this.loadData();
    } else if (action === "new-session") {
      await this.startSession();
    } else if (action === "save-session") {
      const form = this.shadowRoot.querySelector('form[data-form="session"]');
      if (form?.reportValidity()) {
        await this.createSession(Object.fromEntries(new FormData(form).entries()));
      }
    } else if (action === "save-boulder") {
      const form = this.shadowRoot.querySelector('form[data-form="boulder"]');
      if (form?.reportValidity()) {
        await this.createBoulder(Object.fromEntries(new FormData(form).entries()));
      }
    } else if (action === "open-session") {
      this.sessionId = id; this.page = "sessions"; this.render();
    } else if (action === "new-boulder") {
      const session = this.currentSession();
      if (!session || session.endedAt) { this.toast("Öffne zuerst eine aktive Session.", true); return; }
      this.modal = { type: "boulder", sessionId: session.id };
      this.render();
    } else if (action === "delete-session") {
      this.modal = { type: "confirm-delete", kind: "session", id };
      this.render();
    } else if (action === "delete-boulder" || action === "delete-attempt") {
      this.modal = { type: "confirm-delete", kind: action === "delete-boulder" ? "boulder" : "attempt", id, sessionId: button.dataset.sessionId };
      this.render();
    } else if (action === "confirm-delete") {
      await this.deleteRecord();
    } else if (action === "start-attempt") {
      await this.startAttempt(id);
    } else if (action === "stop-attempt") {
      const session = this.currentSession();
      const attempt = session?.attempts?.find((item) => item.id === id);
      if (attempt && !attempt.endedAt) {
        attempt.endedAt = new Date().toISOString();
        attempt.elapsedSeconds = Math.max(0, Math.floor((new Date(attempt.endedAt) - new Date(attempt.startedAt)) / 1000));
        this.modal = { type: "result", attempt };
        await this.saveData();
        this.render();
      }
    } else if (action === "save-result") {
      const session = this.currentSession();
      const attempt = session?.attempts?.find((item) => item.id === id);
      if (attempt) { attempt.succeeded = button.dataset.success === "true"; await this.saveData(); }
      this.modal = null; this.render();
    } else if (action === "end-session") {
      const session = this.data.sessions.find((item) => item.id === id);
      if (session && !this.activeAttempt(session)) {
        session.endedAt = new Date().toISOString();
        await this.saveData();
        this.render();
      } else {
        this.toast("Beende zuerst den laufenden Versuch.", true);
      }
    }
  }

  onSubmit(event) {
    const path = event.composedPath?.() || [];
    const form = path.find((node) => node?.matches?.("form[data-form]"))
      || event.target?.closest?.("form[data-form]");
    if (!form) return;
    event.preventDefault();
    const values = Object.fromEntries(new FormData(form).entries());
    if (form.dataset.form === "session") this.createSession(values);
    if (form.dataset.form === "boulder") this.createBoulder(values);
  }

  async startSession() {
    const active = this.activeSession();
    if (active) {
      this.sessionId = active.id; this.page = "sessions"; this.render();
      return;
    }
    this.modal = { type: "session" }; this.render();
  }

  async createSession(values) {
    const session = {
      id: makeId(),
      title: String(values.title || "").trim(),
      startedAt: new Date().toISOString(),
      endedAt: null,
      boulders: [],
      attempts: [],
    };
    this.data.sessions.push(session);
    this.sessionId = session.id; this.page = "sessions"; this.modal = null;
    await this.saveData(); this.render();
  }

  async createBoulder(values) {
    const session = this.data.sessions.find((item) => item.id === this.modal?.sessionId);
    const name = String(values.name || "").trim();
    const score = String(values.score || "").trim();
    if (!session || session.endedAt) { this.toast("Die Session ist nicht mehr aktiv.", true); return; }
    if (!name || !score || !Number.isFinite(Number(score)) || Number(score) < 0) {
      this.toast("Bitte Bouldername und gültigen Boulderwelt-Score eingeben.", true);
      return;
    }
    session.boulders ||= [];
    session.boulders.push({ id: makeId(), name, score });
    this.modal = null;
    await this.saveData(); this.render();
  }

  async deleteRecord() {
    const { kind, id, sessionId } = this.modal || {};
    if (kind === "session") {
      this.data.sessions = this.data.sessions.filter((session) => session.id !== id);
      if (this.sessionId === id) this.sessionId = null;
    } else {
      const session = this.data.sessions.find((item) => item.id === sessionId);
      if (!session) { this.toast("Die Session wurde nicht gefunden.", true); return; }
      if (kind === "boulder") {
        session.boulders = (session.boulders || []).filter((boulder) => boulder.id !== id);
        session.attempts = (session.attempts || []).filter((attempt) => attempt.boulderId !== id);
      } else if (kind === "attempt") {
        session.attempts = (session.attempts || []).filter((attempt) => attempt.id !== id);
      }
    }
    this.modal = null;
    await this.saveData();
    this.render();
  }

  async startAttempt(boulderId) {
    const session = this.currentSession();
    if (!session || session.endedAt) { this.toast("Öffne zuerst eine aktive Session.", true); return; }
    if (this.activeAttempt(session)) { this.toast("Beende erst deinen laufenden Versuch.", true); return; }
    if (!session.boulders?.some((boulder) => boulder.id === boulderId)) {
      this.toast("Dieser Boulder gehört nicht zu dieser Session.", true);
      return;
    }
    session.attempts ||= [];
    session.attempts.push({ id: makeId(), boulderId, startedAt: new Date().toISOString(), endedAt: null, elapsedSeconds: null, succeeded: null });
    await this.saveData(); this.render();
  }

  updateHeader() {
    const user = this.shadowRoot.querySelector(".user");
    if (user) user.textContent = `👋 ${this._hass?.user?.name || "Home Assistant"}`;
  }

  updateTimer() {
    const timer = this.shadowRoot.querySelector("#timer");
    const attempt = this.activeAttempt();
    if (timer && attempt) {
      timer.textContent = timeLabel((Date.now() - new Date(attempt.startedAt)) / 1000);
      clearTimeout(this.timerTimeout);
      this.timerTimeout = setTimeout(() => this.updateTimer(), 1000);
    } else {
      clearTimeout(this.timerTimeout);
    }
  }
}

customElements.define("boulder-tracker-panel", BoulderTrackerPanel);
