<script>
	// Wir holen die Funktion add() aus der Datei calc.js
	import { add } from './calc';

	// $state() macht eine Variable "reaktiv":
	// Wenn sich der Wert ändert, zeigt die Seite sofort den neuen Wert
	let a = $state(0); // die erste Zahl, am Anfang 0
	let b = $state(0); // die zweite Zahl, am Anfang 0
	let result = $state(0); // das Ergebnis, am Anfang 0

	// Diese Funktion läuft, wenn man auf den Button klickt
	function calc() {
		// Wir rechnen a + b und speichern es in result
		result = add(a, b);
	}
</script>

<!-- Erstes Eingabefeld für Zahlen.
     bind:value={a} heißt: Was man eintippt, steht sofort in der Variable a.
     aria-label ist der Name vom Feld. Den brauchen die Tests, um das Feld zu finden. -->
<input type="number" bind:value={a} aria-label="Zahl 1" />

<!-- Zweites Eingabefeld, gleich wie oben, aber für die Variable b -->
<input type="number" bind:value={b} aria-label="Zahl 2" />

<!-- Der Button. onclick={calc} heißt: Beim Klicken wird calc() ausgeführt -->
<button onclick={calc}>calc</button>

<!-- Hier zeigen wir das Ergebnis. {result} wird durch den Wert ersetzt -->
<p>Result: {result}</p>
