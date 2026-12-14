const { filterEvents } = require('../public/app.js');

const sample = [
    { id: 1, categorie: 'atelier', date: '2027-02-01' },
    { id: 2, categorie: 'conférence', date: '2027-01-10' }
];

test('Empty event list returns no events', () => {
    expect(filterEvents([], 'all')).toEqual([]);
});

test('Category without events returns empty result', () => {
    expect(filterEvents(sample, 'formation')).toEqual([]);
});

test('Conference filter supports accented categories', () => {
    expect(filterEvents(sample, 'conference')
        .map(event => event.id)).toEqual([2]);
});