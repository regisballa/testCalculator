<script>
	import { add } from './calc';

	let a = $state(0);
	let b = $state(0);
	let result = $state(0);

	function calc() {
		result = add(a, b);
	}
</script>

<input type="number" bind:value={a} aria-label="Zahl 1" />
<input type="number" bind:value={b} aria-label="Zahl 2" />
<button onclick={calc}>calc</button>

<p>Result: {result}</p>
