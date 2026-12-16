<script module>
	import preview from '../../../.storybook/preview';
	import Waveform from './Waveform.svelte';

	const { Story } = preview.meta({
		title: 'Audio/Waveform',
		component: Waveform,
		tags: ['autodocs']
	});

	// Stable module scope: the wrapper recreates its instance when these
	// props change identity.
	const AUDIO_URL = '/demo-tone.wav';
	const PEAKS = [
		Array.from(
			{ length: 256 },
			(_, i) => Math.abs(Math.sin(i / 7)) * (0.35 + 0.65 * Math.abs(Math.sin(i / 37)))
		)
	];
	const PEAKS_DURATION = 4;
</script>

<script lang="ts">
	type WaveformRef = {
		play: () => Promise<void> | undefined;
		pause: () => void;
		seek: (seconds: number) => void;
		getDuration: () => number;
		zoom: (minPxPerSec: number) => void;
	};

	let waveform = $state<WaveformRef | null>(null);
	let mounted = $state(true);
	let ready = $state<number | null>(null);
	let currentTime = $state(0);
	let playing = $state(false);
	let error = $state<string | null>(null);
	let zoomLevel = $state(10);
</script>

<Story name="Default" asChild args={{ url: AUDIO_URL }}>
	<div class="demo">
		{#if mounted}
			<Waveform
				bind:this={waveform}
				url={AUDIO_URL}
				onready={(d: number) => (ready = d)}
				ontimeupdate={(t: number) => (currentTime = t)}
				onplay={() => (playing = true)}
				onpause={() => (playing = false)}
				onerror={(e: Error) => (error = e.message)}
			/>
		{/if}
		<div class="controls">
			<button type="button" onclick={() => waveform?.play()}>Play</button>
			<button type="button" onclick={() => waveform?.pause()}>Pause</button>
			<button type="button" onclick={() => waveform?.seek(1)}>Seek 1s</button>
			<button type="button" onclick={() => waveform?.seek(3)}>Seek 3s</button>
			<label>
				Zoom
				<input
					type="range"
					min="10"
					max="200"
					bind:value={zoomLevel}
					oninput={() => waveform?.zoom(zoomLevel)}
				/>
			</label>
			<button
				type="button"
				onclick={() => {
					mounted = !mounted;
					ready = null;
					currentTime = 0;
					playing = false;
				}}
			>
				{mounted ? 'Unmount' : 'Remount'}
			</button>
		</div>
		<p class="status">
			{#if error}
				<span class="error">Error: {error}</span>
			{:else if ready !== null}
				<span>ready ({ready.toFixed(1)}s)</span>
			{:else}
				<span>loading…</span>
			{/if}
			<span>{currentTime.toFixed(1)}s</span>
			<span>{playing ? 'playing' : 'paused'}</span>
			<span>mounted: {mounted ? 'yes' : 'no'}</span>
		</p>
	</div>
</Story>

<Story name="Precomputed peaks" asChild args={{ url: AUDIO_URL }}>
	<div class="demo">
		<Waveform url={AUDIO_URL} peaks={PEAKS} duration={PEAKS_DURATION} />
		<p class="status">peaks + duration given — draws without decoding the file</p>
	</div>
</Story>

<style>
	.demo button,
	.demo input {
		font: inherit;
	}

	.demo .controls {
		display: flex;
		flex-wrap: wrap;
		gap: var(--spacing-8);
		align-items: center;
		margin-top: var(--spacing-8);
	}

	.demo .controls button {
		padding: var(--spacing-4) var(--spacing-16);
		border: 1px solid var(--color-surface);
		border-radius: var(--radius-sm);
		background: var(--color-device);
		color: var(--color-text);
		cursor: pointer;
	}

	.demo .controls button:hover {
		background: var(--color-surface);
	}

	.demo .controls label {
		display: flex;
		gap: var(--spacing-8);
		align-items: center;
		color: var(--color-accent);
		font-size: var(--font-size-sm);
	}

	.demo .status {
		display: flex;
		gap: var(--spacing-16);
		margin-top: var(--spacing-8);
		color: var(--color-accent);
		font-size: var(--font-size-sm);
	}

	.demo .status .error {
		color: var(--color-text);
	}
</style>
