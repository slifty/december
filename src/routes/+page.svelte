<script lang="ts">
	import ActivityCard from "#lib/components/ActivityCard.svelte";
	import Snow from "#lib/components/Snow.svelte";
	import WatchableList from "#lib/components/WatchableList.svelte";
	import { ACTIVITIES, findSubActivities } from "#lib/data/activities.ts";
	import { WATCHABLES } from "#lib/data/watchables.ts";
	import { sortByTimeline } from "#lib/timeline.ts";

	const activities = sortByTimeline(ACTIVITIES);
</script>

<svelte:head>
	<title>December</title>
</svelte:head>

<h1>December</h1>
<p>This stuff doesn't all just happen by itself...</p>

{#each activities as activity (activity.id)}
	<ActivityCard
		id={activity.id}
		{activity}
		subActivities={findSubActivities(activity, ACTIVITIES)}
	/>
{/each}

{#if WATCHABLES.length > 0}
	<h2>Watchables</h2>
	<WatchableList watchables={WATCHABLES} />
{/if}

<Snow />
