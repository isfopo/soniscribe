<script lang="ts">
	/*
	 * Styleguide — renders the T-003 theme (Penpot token set) as living samples.
	 * Semantic markup only: every element below is styled by Blades' element
	 * defaults or this component's element selectors, never by utility classes.
	 */
	const colors: Array<{ name: string; token: string; value: string }> = [
		{ name: 'background', token: '--color-background', value: '#303030' },
		{ name: 'surface', token: '--color-surface', value: '#565656' },
		{ name: 'accent', token: '--color-accent', value: '#b1b0b1' },
		{ name: 'text', token: '--color-text', value: '#ffffff' },
		{ name: 'icon', token: '--color-icon', value: '#ffffff' },
		{ name: 'icon-inverse', token: '--color-icon-inverse', value: '#000000' },
		{ name: 'button', token: '--color-button', value: '#000000' },
		{ name: 'button-active', token: '--color-button-active', value: '#ffffff' },
		{ name: 'device', token: '--color-device', value: '#101010' },
		{ name: 'status-info', token: '--color-status-info', value: '#b1b0b1' },
		{ name: 'status-success', token: '--color-status-success', value: '#b1b0b1' },
		{ name: 'status-warning', token: '--color-status-warning', value: '#b1b0b1' },
		{ name: 'status-error', token: '--color-status-error', value: '#b1b0b1' }
	];

	const typeScale: Array<{ token: string; value: string }> = [
		{ token: '--font-size-xs', value: '12px' },
		{ token: '--font-size-sm', value: '14px' },
		{ token: '--font-size-base', value: '16px' },
		{ token: '--font-size-lg', value: '20px' },
		{ token: '--font-size-xl', value: '28px' }
	];

	const spacing: Array<{ token: string; value: string }> = [
		{ token: '--spacing-4', value: '4px' },
		{ token: '--spacing-8', value: '8px' },
		{ token: '--spacing-12', value: '12px' },
		{ token: '--spacing-16', value: '16px' },
		{ token: '--spacing-20', value: '20px' },
		{ token: '--spacing-24', value: '24px' },
		{ token: '--spacing-32', value: '32px' },
		{ token: '--spacing-40', value: '40px' },
		{ token: '--spacing-48', value: '48px' },
		{ token: '--spacing-64', value: '64px' }
	];

	const radii: Array<{ token: string; value: string }> = [
		{ token: '--radius-sm', value: '10px' },
		{ token: '--radius-md', value: '32px' },
		{ token: '--radius-device', value: '80px' },
		{ token: '--radius-full', value: '9999px' }
	];
</script>

<h1>SoniScribe styleguide</h1>
<p>
	All samples below render from the bare-name variables in <code>theme.css</code> (mirroring the
	Penpot <code>theme</code> token set), wired to Blades through the alias layer. Markup is semantic —
	no utility classes.
</p>

<section>
	<h2>Colors</h2>
	<div class="swatches">
		{#each colors as color (color.token)}
			<figure style="background-color: var({color.token})">
				<figcaption>
					<strong>{color.name}</strong>
					<code>{color.token}</code>
					<span>{color.value}</span>
				</figcaption>
			</figure>
		{/each}
	</div>
</section>

<section>
	<h2>Typography</h2>
	<p>
		DM Sans (400 / 600) is the default family via <code>--font-family-base</code>.
	</p>
	<h3>Type scale</h3>
	<table>
		<thead>
			<tr><th>Token</th><th>Value</th><th>Sample</th></tr>
		</thead>
		<tbody>
			{#each typeScale as size (size.token)}
				<tr>
					<td><code>{size.token}</code></td>
					<td>{size.value}</td>
					<td style="font-size: var({size.token})">The quick brown fox</td>
				</tr>
			{/each}
		</tbody>
	</table>
	<h3>Composites</h3>
	<p class="sample-h2">Heading sample — typography.h2</p>
	<p class="sample-body">Body sample — typography.body</p>
</section>

<section>
	<h2>Spacing (4px scale)</h2>
	<div class="spacing-rows">
		{#each spacing as space (space.token)}
			<div class="spacing-row">
				<code>{space.token}</code>
				<span>{space.value}</span>
				<i style="width: var({space.token})"></i>
			</div>
		{/each}
	</div>
</section>

<section>
	<h2>Radii</h2>
	<div class="radius-row">
		{#each radii as radius (radius.token)}
			<figure class="radius-sample" style="border-radius: var({radius.token})">
				<figcaption><code>{radius.token}</code> {radius.value}</figcaption>
			</figure>
		{/each}
	</div>
</section>

<section>
	<h2>Buttons</h2>
	<p>
		Plain <code>&lt;button&gt;</code> elements — Blades styles them from element selectors; the
		primary fill maps to <code>--color-button</code> (black) with <code>--color-icon</code> (white) text.
	</p>
	<p>
		<button type="button">Primary action</button>
		<button type="button" disabled>Disabled</button>
		<a href="#styleguide">Inline link</a>
	</p>
</section>

<section>
	<h2>Form controls</h2>
	<form>
		<label for="sg-name">Track name</label>
		<input id="sg-name" name="sg-name" type="text" placeholder="A Quiet Voice" />
		<label for="sg-select">Subdivision</label>
		<select id="sg-select" name="sg-select">
			<option>1</option>
			<option>2</option>
			<option>4</option>
			<option>8</option>
		</select>
		<label><input type="checkbox" name="sg-loop" checked /> Loop selection</label>
		<label for="sg-notes">Notes</label>
		<textarea id="sg-notes" name="sg-notes" rows="3" placeholder="Optional notes"></textarea>
	</form>
</section>

<style>
	section {
		margin-block: var(--spacing-32);
	}

	code {
		font-size: var(--font-size-sm);
	}

	.swatches {
		display: flex;
		flex-wrap: wrap;
		gap: var(--spacing-16);
	}

	.swatches figure {
		margin: 0;
		width: 160px;
		border: 1px solid var(--color-accent);
		border-radius: var(--radius-sm);
		overflow: hidden;
	}

	.swatches figcaption {
		display: flex;
		flex-direction: column;
		gap: var(--spacing-4);
		padding: var(--spacing-8);
		background: var(--color-background);
		color: var(--color-text);
		font-size: var(--font-size-xs);
	}

	.swatches figcaption span {
		color: var(--color-accent);
	}

	.sample-h2 {
		font-size: var(--font-size-xl);
		font-weight: var(--font-weight-semibold);
		line-height: var(--line-height-tight);
	}

	.sample-body {
		font-size: var(--font-size-lg);
		font-weight: var(--font-weight-regular);
		line-height: var(--line-height-body);
	}

	.spacing-rows {
		display: flex;
		flex-direction: column;
		gap: var(--spacing-8);
	}

	.spacing-row {
		display: flex;
		align-items: center;
		gap: var(--spacing-12);
	}

	.spacing-row i {
		display: block;
		height: var(--spacing-12);
		background: var(--color-accent);
		border-radius: var(--radius-full);
	}

	.radius-row {
		display: flex;
		gap: var(--spacing-16);
	}

	.radius-sample {
		margin: 0;
		width: 120px;
		height: 80px;
		display: flex;
		align-items: end;
		justify-content: center;
		background: var(--color-surface);
		color: var(--color-text);
		font-size: var(--font-size-xs);
	}

	.radius-sample figcaption {
		padding: var(--spacing-4);
	}
</style>
