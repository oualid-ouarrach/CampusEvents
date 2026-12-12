'use strict';

const CATEGORIES = {
  atelier: "Atelier",
  conference: "Conférence",
  hackathon: "Hackathon",
  formation: "Formation"
};

let EVENTS = [];
const state = { category: "all", query: "", sort: "date-asc" };
const container = document.getElementById("events-container");
const resultsLine = document.getElementById("results-line");

function parseDate(iso) { const p = iso.split("-"); return new Date(+p[0], +p[1] - 1, +p[2]); }
function fmtDay(iso) { return parseDate(iso).getDate(); }
function fmtMonthYear(iso) { return parseDate(iso).toLocaleDateString("fr-FR", { month: "long", year: "numeric" }); }
function fmtFull(iso) { return parseDate(iso).toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long", year: "numeric" }); }
function esc(s) {
  return String(s).replace(/[&<>"']/g, function (c) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
  });
}
const pinSvg = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11Z"/><circle cx="12" cy="10" r="2.6"/></svg>';
const usersSvg = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.2 3.4-5 6.5-5s5.7 1.8 6.5 5M16 5.2a3.5 3.5 0 0 1 0 5.9M17.8 15.3c2 .6 3.3 2.2 3.7 4.7"/></svg>';

function bannerHtml(ev) {
  const time = ev.heure || "00:00";
  return '<div class="card-banner">' +
    '<span class="cat">' + esc(CATEGORIES[ev.categorie] || ev.categorie) + '</span>' +
    '<div class="when"><span class="day">' + fmtDay(ev.date) + '</span>' +
    '<span class="month">' + esc(fmtMonthYear(ev.date)) + '</span>' +
    '<span class="hour">' + esc(time) + '</span></div></div>';
}

function cardHtml(ev) {
  return '<article class="event-card cat-' + ev.categorie + '">' + bannerHtml(ev) +
    '<div class="card-body"><h3>' + esc(ev.titre) + '</h3>' +
    '<span class="place">' + pinSvg + esc(ev.lieu) + '</span>' +
    '<p>' + esc(ev.description) + '</p></div>' +
    '<div class="card-foot"><span class="seats">' + usersSvg + (ev.places || 50) + ' places</span>' +
    '<button type="button" class="details-btn" data-details="' + ev.id + '">Détails ' +
    '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button></div></article>';
}

function visibleEvents() {
  const q = state.query.trim().toLowerCase();
  let list = EVENTS.filter(function (ev) {
    const okCat = state.category === "all" || ev.categorie === state.category;
    const hay = (ev.titre + " " + ev.lieu + " " + ev.description + " " + (CATEGORIES[ev.categorie] || ev.categorie)).toLowerCase();
    return okCat && (!q || hay.indexOf(q) !== -1);
  });
  list.sort(function (a, b) {
    if (state.sort === "date-desc") return b.date.localeCompare(a.date);
    if (state.sort === "title") return a.titre.localeCompare(b.titre, "fr");
    return a.date.localeCompare(b.date);
  });
  return list;
}

function render() {
  const list = visibleEvents();
  if (!list.length) {
    container.innerHTML = '<div class="empty"><h3>Aucun événement ne correspond</h3>' +
      '<p>Essayez un autre mot-clé ou réinitialisez les filtres pour voir tout le programme.</p>' +
      '<button type="button" class="btn" id="reset-btn">Réinitialiser les filtres</button></div>';
    const rb = document.getElementById("reset-btn");
    if (rb) rb.addEventListener("click", resetFilters);
  } else {
    container.innerHTML = list.map(cardHtml).join("");
  }
  const label = state.category === "all" ? "toutes catégories" : (CATEGORIES[state.category] || state.category).toLowerCase() + "s";
  resultsLine.innerHTML = "<b>" + list.length + "</b> événement" + (list.length > 1 ? "s" : "") +
    " · " + label + (state.query.trim() ? " · recherche « " + esc(state.query.trim()) + " »" : "");
  
  const btns = container.querySelectorAll("[data-details]");
  btns.forEach(btn => {
    btn.addEventListener("click", function () { openModal(+this.getAttribute("data-details")); });
  });
}

function setCategory(cat) {
  state.category = cat;
  document.querySelectorAll(".filter-btn").forEach(function (btn) {
    btn.classList.toggle("active", btn.getAttribute("data-category") === cat);
  });
  render();
}

function resetFilters() {
  state.query = "";
  document.getElementById("search-input").value = "";
  setCategory("all");
}

function renderFeatured() {
  if(!EVENTS.length) return;
  const sorted = EVENTS.slice().sort(function (a, b) { return a.date.localeCompare(b.date); });
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const next = sorted.filter(function (e) { return parseDate(e.date) >= today; })[0] || sorted[0];
  
  const target = parseDate(next.date);
  const time = next.heure || "09:00";
  const hm = time.split(":"); 
  target.setHours(+hm[0], +hm[1], 0, 0);
  
  const diff = Math.max(0, target - new Date());
  const days = Math.floor(diff / 86400000);
  const hours = Math.floor(diff % 86400000 / 3600000);
  const mins = Math.floor(diff % 3600000 / 60000);

  document.getElementById("featured").innerHTML =
    '<span class="tag">Prochain événement · ' + esc(CATEGORIES[next.categorie] || next.categorie) + '</span>' +
    '<h2>' + esc(next.titre) + '</h2><p>' + esc(next.description) + '</p>' +
    '<div class="meta"><span><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>' +
    esc(fmtFull(next.date)) + ' · ' + esc(time) + '</span>' +
    '<span>' + pinSvg + esc(next.lieu) + '</span></div>' +
    '<div class="row"><div class="countdown" aria-label="Compte à rebours">' +
    '<div><b>' + days + '</b><span>jours</span></div>' +
    '<div><b>' + hours + '</b><span>heures</span></div>' +
    '<div><b>' + mins + '</b><span>minutes</span></div></div>' +
    '<button type="button" class="btn" id="featured-btn">Voir les détails</button></div>';
  
  document.getElementById("featured-btn").addEventListener("click", function () { openModal(next.id); });
}

const overlay = document.getElementById("overlay");
const modal = document.getElementById("modal");

function openModal(id) {
  const ev = EVENTS.find(e => e.id === id);
  if (!ev) return;
  const time = ev.heure || "09:00";
  const duree = ev.duree || "2 h";
  const places = ev.places || 50;

  modal.className = "modal modal-wrap cat-" + ev.categorie;
  modal.innerHTML =
    '<button type="button" class="modal-close" id="modal-close" aria-label="Fermer">✕</button>' +
    bannerHtml(ev) +
    '<div class="modal-body"><h2 id="modal-title">' + esc(ev.titre) + '</h2>' +
    '<p>' + esc(ev.description) + '</p>' +
    '<div class="modal-meta">' +
    '<div><span>Date</span><b>' + esc(fmtFull(ev.date)) + '</b></div>' +
    '<div><span>Horaire</span><b>' + esc(time) + ' · durée ' + esc(duree) + '</b></div>' +
    '<div><span>Lieu</span><b>' + esc(ev.lieu) + '</b></div>' +
    '<div><span>Places</span><b>' + places + ' places</b></div></div>' +
    '<div class="modal-actions">' +
    '<button type="button" class="btn" id="ics-btn">Ajouter au calendrier</button>' +
    '<button type="button" class="btn ghost" id="modal-back">Retour au programme</button>' +
    '</div></div>';
  overlay.classList.add("open");
  document.body.style.overflow = "hidden";
  document.getElementById("modal-close").addEventListener("click", closeModal);
  document.getElementById("modal-back").addEventListener("click", closeModal);
  document.getElementById("ics-btn").addEventListener("click", function () { downloadIcs(ev); });
  document.getElementById("modal-close").focus();
}

function closeModal() {
  overlay.classList.remove("open");
  document.body.style.overflow = "";
}

overlay.addEventListener("click", function (e) { if (e.target === overlay) closeModal(); });
document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeModal(); });

function downloadIcs(ev) {
  const time = ev.heure || "09:00";
  const p = ev.date.split("-"), hm = time.split(":");
  const start = new Date(+p[0], +p[1] - 1, +p[2], +hm[0], +hm[1]);
  const end = new Date(start.getTime() + 2 * 3600000);
  function stamp(d) {
    function z(n) { return (n < 10 ? "0" : "") + n; }
    return d.getFullYear() + z(d.getMonth() + 1) + z(d.getDate()) + "T" + z(d.getHours()) + z(d.getMinutes()) + "00";
  }
  const ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//CampusEvents//FR", "BEGIN:VEVENT",
    "UID:campusevents-" + ev.id + "@campusevents", "DTSTART:" + stamp(start), "DTEND:" + stamp(end),
    "SUMMARY:" + ev.titre, "LOCATION:" + ev.lieu, "DESCRIPTION:" + ev.description,
    "END:VEVENT", "END:VCALENDAR"].join("\r\n");
  const blob = new Blob([ics], { type: "text/calendar" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "campusevents-" + ev.id + ".ics";
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(function () { URL.revokeObjectURL(a.href); }, 2000);
}

document.addEventListener('DOMContentLoaded', () => {
  fetch('data/events.json')
    .then(res => res.json())
    .then(data => {
      EVENTS = data;
      
      document.getElementById("stat-events").textContent = EVENTS.length;
      document.querySelectorAll("[data-count]").forEach(el => {
        const key = el.getAttribute("data-count");
        el.textContent = key === "all" ? EVENTS.length : EVENTS.filter(e => e.categorie === key).length;
      });

      document.querySelectorAll(".filter-btn").forEach(btn => {
        btn.addEventListener("click", function () { setCategory(this.getAttribute("data-category")); });
      });

      document.querySelectorAll("[data-goto]").forEach(tile => {
        tile.addEventListener("click", function () {
          setCategory(this.getAttribute("data-goto"));
          document.getElementById("evenements").scrollIntoView({ behavior: "smooth" });
        });
      });

      document.getElementById("search-input").addEventListener("input", function () {
        state.query = this.value; render();
      });
      document.getElementById("search-form").addEventListener("submit", function (e) {
        e.preventDefault();
        document.getElementById("evenements").scrollIntoView({ behavior: "smooth" });
      });
      document.getElementById("sort-select").addEventListener("change", function () {
        state.sort = this.value; render();
      });

      renderFeatured();
      render();
    })
    .catch(err => {
      console.error("Erreur de chargement", err);
      container.innerHTML = '<div class="empty"><h3>Erreur</h3><p>Impossible de charger les événements.</p></div>';
    });
});