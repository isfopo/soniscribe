<script lang="ts">
	import WaveSurfer from 'wavesurfer.js';
	import ZoomPlugin from 'wavesurfer.js/plugins/zoom';
	import type { WaveSurferOptions } from 'wavesurfer.js';

	interface Props {
		/** Audio URL to load. */
		url: string;
		/**
		 * Optional precomputed peaks, one array per channel. When given together
		 * with `duration`, the waveform draws without decoding the file first.
		 * Pass a stable array (module scope or `$state`): the instance is
		 * recreated when this prop's identity changes.
		 */
		peaks?: WaveSurferOptions['peaks'];
		/** Precomputed audio duration in seconds (use together with `peaks`). */
		duration?: number;
		/** Waveform height in pixels (wavesurfer's default is 128). */
		height?: number;
		/** Wheel/pinch zoom via the Zoom plugin. Vertical wheel over the waveform zooms instead of scrolling the page. */
		zoomable?: boolean;
		/** Fires when the audio is decoded and can play. */
		onready?: (duration: number) => void;
		/** Fires continuously with the current time in seconds. */
		ontimeupdate?: (currentTime: number) => void;
		/** Fires when the source cannot be fetched or decoded. */
		onerror?: (error: Error) => void;
		/** Fires when playback starts. */
		onplay?: () => void;
		/** Fires when playback pauses. */
		onpause?: () => void;
	}

	let {
		url,
		peaks,
		duration,
		height = 128,
		zoomable = true,
		onready,
		ontimeupdate,
		onerror,
		onplay,
		onpause
	}: Props = $props();

	let container: HTMLDivElement | undefined = $state();
	// Deliberately not $state: writing $state inside the effect below would
	// retrigger it. The effect's own cleanup owns the teardown.
	let ws: WaveSurfer | null = null;

	/**
	 * Canvas2d fill styles cannot resolve CSS variables, so token values are
	 * read from the root at instance-creation time.
	 */
	function cssVar(name: string, fallback: string): string {
		const value = getComputedStyle(document.documentElement).getPropertyValue(name);
		return value.trim() || fallback;
	}

	$effect(() => {
		const el = container;
		if (!el || !url) return;

		const instance = WaveSurfer.create({
			container: el,
			url,
			peaks,
			duration,
			height,
			// Default rendering; colors wired to theme tokens (the design's
			// waveform is a placeholder — revisit styling with T-006.01).
			waveColor: cssVar('--color-accent', '#b1b0b1'),
			progressColor: cssVar('--color-text', '#ffffff'),
			plugins: zoomable ? [ZoomPlugin.create()] : []
		});

		// Callback props are only read when an event fires (outside this
		// effect), so they are not effect dependencies.
		instance.on('ready', (d) => onready?.(d));
		instance.on('timeupdate', (t) => ontimeupdate?.(t));
		instance.on('error', (e) => onerror?.(e));
		instance.on('play', () => onplay?.());
		instance.on('pause', () => onpause?.());

		ws = instance;
		return () => {
			instance.destroy();
			if (ws === instance) ws = null;
		};
	});

	/** Start playback from the current position. */
	export function play(): Promise<void> | undefined {
		return ws?.play();
	}

	/** Pause playback. */
	export function pause(): void {
		ws?.pause();
	}

	/** Seek to an absolute time in seconds. */
	export function seek(seconds: number): void {
		const total = ws?.getDuration() ?? 0;
		if (total > 0) ws?.seekTo(Math.min(Math.max(seconds / total, 0), 1));
	}

	/** Total duration in seconds; 0 until ready. */
	export function getDuration(): number {
		return ws?.getDuration() ?? 0;
	}

	/** Programmatic zoom: minimum pixels per second of audio. */
	export function zoom(minPxPerSec: number): void {
		ws?.zoom(minPxPerSec);
	}
</script>

<div class="waveform" bind:this={container}></div>

<style>
	.waveform {
		width: 100%;
	}
</style>
