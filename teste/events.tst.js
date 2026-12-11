const events = require('../public/data/events.json');

test('les IDs des événements doivent être uniques', () => {
  const ids = events.map(event => event.id);
  const uniqueIds = new Set(ids);
  expect(uniqueIds.size).toBe(ids.length);
});