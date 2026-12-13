
// Importation des donnees
const events = require("../public/data/events.json");

// Importation des fonctions du frontend
const {
    normalizeCategory,
    normalizeEvent,
    filterEvents
} = require("../public/app.js");


// TEST 1 : Liste des evenements non vide
test("Events list is not empty", () => {
    expect(Array.isArray(events)).toBe(true);
    expect(events.length).toBeGreaterThan(0);
});


// TEST 2 : Chaque evenement possede un ID
test("Every event has an ID", () => {
    events.forEach(event => {
        expect(event.id).toBeDefined();
        expect(event.id).not.toBeNull();
    });
});


// TEST 3 : Identifiants uniques
test("Event IDs are unique", () => {
    const ids = events.map(event => event.id);
    expect(new Set(ids).size).toBe(ids.length);
});


// TEST 4 : Titres obligatoires
test("Every event has a title", () => {
    events.forEach(event => {
        const title = event.titre ?? event.title;
        expect(typeof title).toBe("string");
        expect(title.trim().length).toBeGreaterThan(0);
    });
});


// TEST 5 : Format des dates
test("Every event has a valid date format", () => {
    events.forEach(event => {
        expect(event.date).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    });
});


// TEST 6 : Normalisation des categories
test("Category normalization works", () => {
    expect(normalizeCategory("Conférence"))
        .toBe("conference");
});


// TEST 7 : Normalisation des titres
test("Event normalization works", () => {
    const event = normalizeEvent({
        id: 1,
        title: "Cloud Computing"
    });

    expect(event.titre).toBe("Cloud Computing");
});


// TEST 8 : Filtrage des ateliers
test("Workshop filter works", () => {
    const result = filterEvents(events, "atelier");

    expect(result.length).toBeGreaterThan(0);

    result.forEach(event => {
        expect(event.categorie).toBe("atelier");
    });
});


// TEST 9 : Afficher tous les evenements
test("All events filter works", () => {
    expect(filterEvents(events, "all").length)
        .toBe(events.length);
});


// TEST 10 : Tri chronologique
test("Events are sorted by date", () => {
    const result = filterEvents(events, "all");
    const dates = result.map(event => event.date);

    expect(dates).toEqual([...dates].sort());
});
