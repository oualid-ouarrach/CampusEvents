const events = require('../public/data/events.json');

test('Les IDs doivent être uniques', () => {
  const ids = events.map(event => event.id);
  const uniqueIds = new Set(ids);
  expect(uniqueIds.size).toBe(ids.length);
});

// Zid had l'tests jdad hna:
test('Chaque événement a tous les champs obligatoires', () => {
  events.forEach(event => {
    expect(event).toHaveProperty('id');
    expect(event).toHaveProperty('titre');
    expect(event).toHaveProperty('date');
    expect(event).toHaveProperty('lieu');
    expect(event).toHaveProperty('categorie');
    expect(event).toHaveProperty('description');
  });
});
test('La date doit être au format YYYY-MM-DD', () => {
  const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
  events.forEach(event => {
    expect(event.date).toMatch(dateRegex);
  });
});