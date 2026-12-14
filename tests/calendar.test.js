const { durationMinutes } = require('../public/app.js');

test.each([
    ['3 h', 180],
    ['1 h 30', 90],
    ['48 h', 2880],
    ['0 h 30', 30],
    ['invalid', 120]
])('Duration %s returns %i minutes', (value, expected) => {
    expect(durationMinutes(value)).toBe(expected);
});
