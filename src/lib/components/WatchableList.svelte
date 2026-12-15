<script lang="ts">
	import { formatDuration, formatLabel } from "../format.ts";
	import { PHASES } from "../schemas/phase.ts";
	import { MAX_TRADITION_LEVEL } from "../schemas/tradition-level.ts";
	import type { ListedWatchable } from "../data/watchables.ts";

	const { watchables }: { watchables: readonly ListedWatchable[] } = $props();
</script>

<ul class="watchables">
	{#each watchables as watchable (watchable.id)}
		<li id={watchable.id}>
			<strong>{watchable.title}</strong>
			{#if watchable.releaseYear !== undefined}
				({watchable.releaseYear})
			{/if}
			{#if watchable.description !== undefined}
				<p>{watchable.description}</p>
			{/if}
			<dl>
				<dt>Tradition level</dt>
				<dd>{watchable.traditionLevel} / {MAX_TRADITION_LEVEL}</dd>
				<dt>Phases</dt>
				<dd>
					{watchable.phases.map((phaseId) => PHASES[phaseId].name).join(", ")}
				</dd>
				{#if watchable.timesOfDay !== undefined}
					<dt>Time of day</dt>
					<dd>{watchable.timesOfDay.map(formatLabel).join(", ")}</dd>
				{/if}
				{#if watchable.durationMinutes !== undefined}
					<dt>Duration</dt>
					<dd>{formatDuration(watchable.durationMinutes)}</dd>
				{/if}
			</dl>
		</li>
	{/each}
</ul>

<style>
	.watchables {
		list-style: none;
		padding: 0;
	}

	li {
		border: 1px solid black;
		margin-block: 0.5rem;
		padding: 0.5rem 0.75rem;
	}

	p {
		margin: 0.25rem 0 0;
	}

	dl {
		display: grid;
		grid-template-columns: max-content 1fr;
		gap: 0.25rem 1rem;
		margin: 0.5rem 0 0;
	}

	dt {
		font-weight: bold;
	}

	dd {
		margin: 0;
	}
</style>
