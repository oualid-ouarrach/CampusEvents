'use strict';
/*
 * CampusEvents — app.js (tâche Membre 3, branche feat/events)
 * Charge public/data/events.json, affiche les cartes, filtre par
 * catégorie, recherche, tri, fiche détail et ajout au calendrier.
 * Compatible avec l'index.html professionnel (tâche Salma) :
 * #events-container, .filter-btn[data-category], #search-input.
 * La catégorie "conférence" du JSON est normalisée en "conference"
 * pour les classes CSS et les boutons de filtre.
 */
function normalizeCategory(value) {
  return String(value || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}
function durationMinutes(value) {
  var match = String(value).trim().match(/^([0-9]+)\s*h(?:\s*([0-9]+))?$/i);
  if (!match) return 120;
  var hours = Number(match[1]);
  var minutes = Number(match[2] || 0);
  var total = hours * 60 + minutes;
  return minutes < 60 && total > 0 ? total : 120;
}

function normalizeEvent(event) {
  return {
    id: event.id,
    titre: event.titre || event.title || '',
    date: event.date || '',
    heure: event.heure || '09:00',
    duree: event.duree || '—',
    lieu: event.lieu || event.location || '',
    categorie: normalizeCategory(event.categorie || event.category || ''),
    places: event.places != null ? event.places : '—',
    description: event.description || '',
  };
}
function filterEvents(events, category) {
  var wanted = normalizeCategory(category || 'all');
  return events.map(normalizeEvent)
    .filter(function (e) { return wanted === 'all' || wanted === 'tous' || e.categorie === wanted; })
    .sort(function (a, b) { return a.date.localeCompare(b.date); });
}
if (typeof document !== 'undefined') {
var CATEGORIES = {
  atelier: "Atelier",
  conference: "Conférence",
  hackathon: "Hackathon",
  formation: "Formation"
};

var EVENTS = [];

var state = { category: "all", query: "", sort: "date-asc" };
var container = document.getElementById("events-container");
var resultsLine = document.getElementById("results-line");

function parseDate(iso) { var p = iso.split("-"); return new Date(+p[0], +p[1] - 1, +p[2]); }
function fmtDay(iso) { return parseDate(iso).getDate(); }
function fmtMonthYear(iso) {
  return parseDate(iso).toLocaleDateString("fr-FR", { month: "long", year: "numeric" });
}
function fmtFull(iso) {
  return parseDate(iso).toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
}
function esc(s) {
  return String(s).replace(/[&<>"']/g, function (c) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
  });
}
var pinSvg = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11Z"/><circle cx="12" cy="10" r="2.6"/></svg>';
var usersSvg = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.2 3.4-5 6.5-5s5.7 1.8 6.5 5M16 5.2a3.5 3.5 0 0 1 0 5.9M17.8 15.3c2 .6 3.3 2.2 3.7 4.7"/></svg>';

function bannerHtml(ev) {
  return '<div class="card-banner">' +
    '<span class="cat">' + esc(CATEGORIES[ev.categorie]) + '</span>' +
    '<div class="when"><span class="day">' + fmtDay(ev.date) + '</span>' +
    '<span class="month">' + esc(fmtMonthYear(ev.date)) + '</span>' +
    '<span class="hour">' + esc(ev.heure) + '</span></div></div>';
}

function cardHtml(ev) {
  return '<article class="event-card cat-' + ev.categorie + '">' + bannerHtml(ev) +
    '<div class="card-body"><h3>' + esc(ev.titre) + '</h3>' +
    '<span class="place">' + pinSvg + esc(ev.lieu) + '</span>' +
    '<p>' + esc(ev.description) + '</p></div>' +
    '<div class="card-foot"><span class="seats">' + usersSvg + ev.places + ' places</span>' +
    '<button type="button" class="details-btn" data-details="' + ev.id + '">Détails ' +
    '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button></div></article>';
}

function visibleEvents() {
  var q = normalizeCategory(state.query.trim());
  var list = EVENTS.filter(function (ev) {
    var okCat = state.category === "all" || ev.categorie === state.category;
    var hay = normalizeCategory(ev.titre + " " + ev.lieu + " " + ev.description + " " + CATEGORIES[ev.categorie]);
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
  var list = visibleEvents();
  if (!list.length) {
    container.innerHTML = '<div class="empty"><h3>Aucun événement ne correspond</h3>' +
      '<p>Essayez un autre mot-clé ou réinitialisez les filtres pour voir tout le programme.</p>' +
      '<button type="button" class="btn" id="reset-btn">Réinitialiser les filtres</button></div>';
    var rb = document.getElementById("reset-btn");
    if (rb) rb.addEventListener("click", resetFilters);
  } else {
    container.innerHTML = list.map(cardHtml).join("");
  }
  var label = state.category === "all" ? "toutes catégories" : CATEGORIES[state.category].toLowerCase() + "s";
  resultsLine.innerHTML = "<b>" + list.length + "</b> événement" + (list.length > 1 ? "s" : "") +
    " · " + label + (state.query.trim() ? " · recherche « " + esc(state.query.trim()) + " »" : "");
  var btns = container.querySelectorAll("[data-details]");
  for (var i = 0; i < btns.length; i++) {
    btns[i].addEventListener("click", function () { openModal(+this.getAttribute("data-details")); });
  }
}

function setCategory(cat) {
  state.category = cat;
  var btns = document.querySelectorAll(".filter-btn");
  for (var i = 0; i < btns.length; i++) {
    btns[i].classList.toggle("active", btns[i].getAttribute("data-category") === cat);
  }
  render();
}
function resetFilters() {
  state.query = "";
  document.getElementById("search-input").value = "";
  setCategory("all");
}

function updateCounts() {
  document.getElementById("stat-events").textContent = EVENTS.length;
  var countEls = document.querySelectorAll("[data-count]");
  for (var c = 0; c < countEls.length; c++) {
    var key = countEls[c].getAttribute("data-count");
    countEls[c].textContent = key === "all" ? EVENTS.length :
      EVENTS.filter(function (e) { return e.categorie === key; }).length;
  }
}

var filterBtns = document.querySelectorAll(".filter-btn");
for (var f = 0; f < filterBtns.length; f++) {
  filterBtns[f].addEventListener("click", function () { setCategory(this.getAttribute("data-category")); });
}
var tiles = document.querySelectorAll("[data-goto]");
for (var t = 0; t < tiles.length; t++) {
  tiles[t].addEventListener("click", function () {
    setCategory(this.getAttribute("data-goto"));
    document.getElementById("evenements").scrollIntoView({ behavior: "smooth" });
  });
}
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

/* Featured = prochain événement à venir (sinon le premier du programme) */
function renderFeatured() {
  if (!EVENTS.length) {
    document.getElementById("featured").innerHTML =
      "<h2>Aucun evenement programme</h2>";
    return;
  }
  var sorted = EVENTS.slice().sort(function (a, b) { return a.date.localeCompare(b.date); });
  var today = new Date(); today.setHours(0, 0, 0, 0);
  var next = sorted.filter(function (e) { return parseDate(e.date) >= today; })[0] || sorted[0];
  var target = parseDate(next.date);
  var hm = next.heure.split(":"); target.setHours(+hm[0], +hm[1], 0, 0);
  var diff = Math.max(0, target - new Date());
  var days = Math.floor(diff / 86400000);
  var hours = Math.floor(diff % 86400000 / 3600000);
  var mins = Math.floor(diff % 3600000 / 60000);
  document.getElementById("featured").innerHTML =
    '<span class="tag">Prochain événement · ' + esc(CATEGORIES[next.categorie]) + '</span>' +
    '<h2>' + esc(next.titre) + '</h2><p>' + esc(next.description) + '</p>' +
    '<div class="meta"><span><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>' +
    esc(fmtFull(next.date)) + ' · ' + esc(next.heure) + '</span>' +
    '<span>' + pinSvg + esc(next.lieu) + '</span></div>' +
    '<div class="row"><div class="countdown" aria-label="Compte à rebours">' +
    '<div><b>' + days + '</b><span>jours</span></div>' +
    '<div><b>' + hours + '</b><span>heures</span></div>' +
    '<div><b>' + mins + '</b><span>minutes</span></div></div>' +
    '<button type="button" class="btn" id="featured-btn">Voir les détails</button></div>';
  document.getElementById("featured-btn").addEventListener("click", function () { openModal(next.id); });
  
}

/* Modal + ajout au calendrier (.ics) */
var overlay = document.getElementById("overlay");
var modal = document.getElementById("modal");
function openModal(id) {
  var ev = EVENTS.filter(function (e) { return e.id === id; })[0];
  if (!ev) return;
  modal.className = "modal modal-wrap cat-" + ev.categorie;
  modal.innerHTML =
    '<button type="button" class="modal-close" id="modal-close" aria-label="Fermer">✕</button>' +
    bannerHtml(ev) +
    '<div class="modal-body"><h2 id="modal-title">' + esc(ev.titre) + '</h2>' +
    '<p>' + esc(ev.description) + '</p>' +
    '<div class="modal-meta">' +
    '<div><span>Date</span><b>' + esc(fmtFull(ev.date)) + '</b></div>' +
    '<div><span>Horaire</span><b>' + esc(ev.heure) + ' · durée ' + esc(ev.duree) + '</b></div>' +
    '<div><span>Lieu</span><b>' + esc(ev.lieu) + '</b></div>' +
    '<div><span>Places</span><b>' + ev.places + ' places</b></div></div>' +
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
  var p = ev.date.split("-"), hm = ev.heure.split(":");
  var start = new Date(+p[0], +p[1] - 1, +p[2], +hm[0], +hm[1]);
  var end = new Date(start.getTime() + durationMinutes(ev.duree) * 60000);
  function stamp(d) {
    function z(n) { return (n < 10 ? "0" : "") + n; }
    return d.getFullYear() + z(d.getMonth() + 1) + z(d.getDate()) + "T" + z(d.getHours()) + z(d.getMinutes()) + "00";
  }
  var ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//CampusEvents//FR", "BEGIN:VEVENT",
    "UID:campusevents-" + ev.id + "@campusevents", "DTSTART:" + stamp(start), "DTEND:" + stamp(end),
    "SUMMARY:" + ev.titre, "LOCATION:" + ev.lieu, "DESCRIPTION:" + ev.description,
    "END:VEVENT", "END:VCALENDAR"].join("\r\n");
  var blob = new Blob([ics], { type: "text/calendar" });
  var a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "campusevents-" + ev.id + ".ics";
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(function () { URL.revokeObjectURL(a.href); }, 2000);
}

fetch("data/events.json")
  .then(function (r) { if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); })
  .then(function (data) {
    EVENTS = data.map(normalizeEvent);
    updateCounts(); renderFeatured(); render();
  })
  .catch(function (err) {
    console.error("Erreur lors du chargement des événements :", err);
    container.innerHTML = '<div class="empty"><h3>Impossible de charger les événements</h3><p>Réessayez plus tard.</p></div>';
  });

}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { normalizeEvent, normalizeCategory, filterEvents, durationMinutes };
}
