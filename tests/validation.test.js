const events = require('../public/data/events.json');

const categories = ['atelier', 'conference', 'hackathon', 'formation'];

test('Event categories are valid', () => {
    events.forEach(event => {
        const category = event.categorie.toLowerCase()
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '');

        expect(categories).toContain(category);
    });
});

test('Event IDs are positive integers', () => {
    events.forEach(event => {
        expect(Number.isInteger(event.id)).toBe(true);
        expect(event.id).toBeGreaterThan(0);
    });
});

test('Required fields are not empty', () => {
    events.forEach(event => {
        ['titre', 'lieu', 'description', 'categorie'].forEach(field => {
            expect(typeof event[field]).toBe('string');
            expect(event[field].trim()).not.toBe('');
        });
    });
});

test('Event dates are real calendar dates', () => {
    events.forEach(event => {
        const date = new Date(event.date + 'T00:00:00Z');
        expect(isNaN(date.getTime())).toBe(false);
        expect(date.toISOString().slice(0, 10)).toBe(event.date);
    });
});

test('Event hours are valid', () => {
    events.forEach(event => {
        expect(event.heure).toMatch(/^([01]\d|2[0-3]):[0-5]\d$/);
    });
});

test('Event capacity is valid', () => {
    events.forEach(event => {
        expect(Number.isInteger(event.places)).toBe(true);
        expect(event.places).toBeGreaterThan(0);
    });
});


test('All events have valid durations', () => {
    events.forEach(event => {
        expect(typeof event.duree).toBe('string');

        const match = event.duree.trim()
            .match(/^(\d+)\s*h(?:\s*(\d+))?$/i);

        expect(match).not.toBeNull();

        const hours = Number(match[1]);
        const minutes = Number(match[2] || 0);

        expect(minutes).toBeLessThan(60);
        expect(hours * 60 + minutes).toBeGreaterThan(0);
    });
});
