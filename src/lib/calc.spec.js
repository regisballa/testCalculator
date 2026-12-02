// ===== UNIT-TEST =====
// Ein Unit-Test testet nur ein kleines Stück Code, hier die Funktion add().
// Es gibt keinen Browser und keine Seite, nur JavaScript.
// Starten mit: npm run test:unit -- --run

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
});
