// ===== E2E-TEST (End-to-End) =====
// Ein E2E-Test testet die ganze App von Anfang bis Ende.
// Playwright baut die App, startet sie und öffnet einen echten Browser.
// Dann macht der Test genau das, was ein echter Benutzer macht.
// Starten mit: npm run test:e2e

// test = ein Test, expect = wir prüfen etwas (diesmal von Playwright, nicht Vitest)
import { expect, test } from '@playwright/test';

// Der Test. { page } ist der Browser-Tab, den Playwright uns gibt
test('calculator adds two numbers', async ({ page }) => {
	// Schritt 1: Die Startseite "/" öffnen
	await page.goto('/');

	// Schritt 2: Das Feld "Zahl 1" suchen und 2 eintippen
	await page.getByLabel('Zahl 1').fill('2');
	// Schritt 3: Das Feld "Zahl 2" suchen und 3 eintippen
	await page.getByLabel('Zahl 2').fill('3');
	// Schritt 4: Den Button "calc" suchen und klicken
	await page.getByRole('button', { name: 'calc' }).click();

	// Schritt 5: Prüfen, ob "Result: 5" auf der Seite sichtbar ist
	await expect(page.getByText('Result: 5')).toBeVisible();
});
