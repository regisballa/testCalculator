// ===== KOMPONENTENTEST =====
// Ein Komponententest testet nur eine Svelte-Komponente, hier Calculator.svelte.
// Die Komponente läuft in einem echten Browser, aber ohne die ganze App.
// Starten mit: npm run test:unit -- --run

// page = die Browser-Seite, auf der wir suchen, tippen und klicken
import { page } from 'vitest/browser';
// Die Test-Werkzeuge: describe = Gruppe, it = ein Test, expect = prüfen
import { describe, expect, it } from 'vitest';
// render() zeigt eine Svelte-Komponente im Browser an
import { render } from 'vitest-browser-svelte';
// Die Komponente, die wir testen wollen
import Calculator from './Calculator.svelte';

// Eine Gruppe mit allen Tests für Calculator.svelte
describe('Calculator.svelte', () => {
	// Der Test. "async" brauchen wir, weil der Browser etwas Zeit braucht
	it('shows the result after click on calc', async () => {
		// Schritt 1: Die Komponente im Browser anzeigen
		render(Calculator);

		// Schritt 2: Das Feld "Zahl 1" suchen und 2 eintippen
		await page.getByLabelText('Zahl 1').fill('2');
		// Schritt 3: Das Feld "Zahl 2" suchen und 3 eintippen
		await page.getByLabelText('Zahl 2').fill('3');
		// Schritt 4: Den Button mit dem Text "calc" suchen und klicken
		await page.getByRole('button', { name: 'calc' }).click();

		// Schritt 5: Prüfen, ob "Result: 5" auf der Seite steht
		await expect.element(page.getByText('Result: 5')).toBeInTheDocument();
	});
});
