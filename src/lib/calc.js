// Diese Datei hat nur die Rechen-Logik, ohne HTML.
// So können wir sie alleine testen (Unit-Test).

/**
 * @param {number} a die erste Zahl
 * @param {number} b die zweite Zahl
 */
// "export" heißt: andere Dateien dürfen diese Funktion benutzen
export function add(a, b) {
	// Wir rechnen a plus b und geben das Ergebnis zurück
	return a + b;
}
