<script lang="ts">
	import { onMount } from 'svelte';
	import Waveform from '#lib/components/Waveform.svelte';

	type WaveformRef = {
		play: () => Promise<void> | undefined;
		pause: () => void;
		seek: (seconds: number) => void;
		getDuration: () => number;
		zoom: (minPxPerSec: number) => void;
	};

	let waveform = $state<WaveformRef | null>(null);
	let mounted = $state(true);
	let phase = $state('starting');
	let results = $state<Record<string, string>>({});

	let readyCount = 0;
	let errorCount = 0;
	let timeupdateCount = 0;
	let playCount = 0;
	let pauseCount = 0;
	let lastTime = 0;

	const sleep = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

	async function waitFor(condition: () => boolean, guardMs: number): Promise<boolean> {
		const start = performance.now();
		while (!condition() && performance.now() - start < guardMs) await sleep(100);
		return condition();
	}

	// wavesurfer renders inside a shadow root, so the host div (not document)
	// is where the canvases live. -1 canvases means no host at all.
	function probe(label: string): string {
		const host = document.querySelector('.waveform > div');
		const canvases = host?.shadowRoot ? host.shadowRoot.querySelectorAll('canvas').length : -1;
		return `${label}: host=${host ? 1 : 0} canvases=${canvases}`;
	}

	// Zoom grows the scroll container to duration × minPxPerSec.
	function scrollWidth(): number {
		const host = document.querySelector('.waveform > div');
		const scroll = host?.shadowRoot?.querySelector('.scroll') as HTMLElement | null;
		return scroll?.scrollWidth ?? -1;
	}

	onMount(() => {
		void (async () => {
			phase = 'mounted';
			await sleep(1500);
			results.mounted = probe('t1500');
			await waveform?.play()?.catch(() => {});
			await waitFor(() => readyCount >= 1, 15000);
			results.ready = String(readyCount);
			results.duration = String(waveform?.getDuration() ?? -1);
			results.played = String(playCount);
			results.errors = String(errorCount);
			results.afterReady = probe('ready');
			await waitFor(() => timeupdateCount > 0, 2000);
			results.timeupdates = String(timeupdateCount);
			waveform?.pause();
			await sleep(400);
			results.paused = String(pauseCount);
			waveform?.seek(2);
			await waitFor(() => Math.abs(lastTime - 2) < 0.3, 2500);
			results.seekedTo = lastTime.toFixed(2);

			mounted = false;
			phase = 'unmounted';
			await sleep(600);
			results.duringUnmount = probe('unmounted');

			mounted = true;
			phase = 'remounted';
			const secondReady = await waitFor(() => readyCount >= 2, 15000);
			results.readyAfterRemount = String(readyCount);
			results.secondReadyFired = String(secondReady);
			results.errorsAfterRemount = String(errorCount);
			results.afterRemount = probe('remounted');
			results.zoomBefore = String(scrollWidth());
			waveform?.zoom(500);
			await sleep(400);
			results.zoomAfter = String(scrollWidth());
			results.elapsedMs = String(Math.round(performance.now()));
			phase = 'done';
		})();
	});
</script>

<h1>Waveform test</h1>
<p id="phase">{phase}</p>
{#if mounted}
	<Waveform
		bind:this={waveform}
		url="/demo-tone.wav"
		onready={() => readyCount++}
		ontimeupdate={(t: number) => {
			timeupdateCount++;
			lastTime = t;
		}}
		onerror={() => errorCount++}
		onplay={() => playCount++}
		onpause={() => pauseCount++}
	/>
{/if}
<pre id="results">{JSON.stringify(results, null, 1)}</pre>
