// ===== UNIT-TEST =====
// Ein Unit-Test testet nur ein kleines Stück Code, hier die Funktion add().
// Es gibt keinen Browser und keine Seite, nur JavaScript.
// Starten mit: npx vitest --run src/lib/calc.spec.js

// Wir holen die Test-Werkzeuge von Vitest:
// describe = Gruppe von Tests, it = ein Test, expect = wir prüfen ein Ergebnis
import { describe, it, expect } from 'vitest';
// Wir holen die Funktion, die wir testen wollen
import { add } from './calc';

// Eine Gruppe mit dem Namen "add" (alle Tests für die Funktion add)
describe('add', () => {
	// Test 1: Zwei normale Zahlen
	it('adds two numbers', () => {
		// Wir erwarten: 2 + 3 ist genau 5
		expect(add(2, 3)).toBe(5);
	});

	// Test 2: Mit einer negativen Zahl
	it('works with negative numbers', () => {
		// Wir erwarten: -4 + 1 ist genau -3
		expect(add(-4, 1)).toBe(-3);
	});

	// Test 3: Zwei negative Zahlen
	it('adds two negative numbers', () => {
		// Wir erwarten: -2 + -5 ist genau -7
		expect(add(-2, -5)).toBe(-7);
	});

	// Test 4: Mit der Zahl 0
	it('works with 0', () => {
		// 0 + 7 ist 7 (0 ändert nichts)
		expect(add(0, 7)).toBe(7);
		// 0 + 0 ist 0
		expect(add(0, 0)).toBe(0);
	});

	// Test 5: Zahl plus die gleiche negative Zahl
	it('gives 0 when a number and its negative are added', () => {
		// 5 + -5 ist 0
		expect(add(5, -5)).toBe(0);
	});

	// Test 6: Kommazahlen
	it('adds decimal numbers', () => {
		// 1.5 + 2.5 ist genau 4
		expect(add(1.5, 2.5)).toBe(4);
	});

	// Test 7: Kommazahlen mit kleinem Rechenfehler
	it('adds 0.1 and 0.2', () => {
		// Der Computer rechnet 0.1 + 0.2 = 0.30000000000000004
		// Darum nehmen wir toBeCloseTo: Das Ergebnis muss nur fast 0.3 sein
		expect(add(0.1, 0.2)).toBeCloseTo(0.3);
	});

	// Test 8: Große Zahlen
	it('adds big numbers', () => {
		// 1000000 + 2000000 ist 3000000
		expect(add(1000000, 2000000)).toBe(3000000);
	});

	// Test 9: Die Reihenfolge ist egal
	it('gives the same result in both orders', () => {
		// 2 + 3 muss gleich sein wie 3 + 2
		expect(add(2, 3)).toBe(add(3, 2));
	});

	// Test 10: Das Ergebnis ist immer eine Zahl
	it('returns a number', () => {
		// typeof sagt uns den Typ. Wir erwarten "number"
		expect(typeof add(2, 3)).toBe('number');
	});
});