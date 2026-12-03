import { activitySchema } from "../schemas/activity.ts";
import type { Activity } from "../schemas/activity.ts";

export type ListedActivity = Activity & { readonly id: string };

const JSON_EXTENSION = ".json";

const activityFiles = import.meta.glob<unknown>("./activities/*.json", {
	eager: true,
	import: "default",
});

export const activityIdFromPath = (path: string): string =>
	path.slice(path.lastIndexOf("/") + 1, -JSON_EXTENSION.length);

export const findSubActivities = (
	activity: ListedActivity,
	activities: readonly ListedActivity[],
): readonly ListedActivity[] =>
	activity.subActivities.map((subActivityId) => {
		const subActivity = activities.find(({ id }) => id === subActivityId);
		if (subActivity === undefined || subActivity.id === activity.id) {
			throw new Error(
				`${activity.id} lists ${subActivityId}, which is not another activity`,
			);
		}
		return subActivity;
	});

const assertSubActivitiesExist = (
	activities: readonly ListedActivity[],
): readonly ListedActivity[] => {
	for (const activity of activities) {
		findSubActivities(activity, activities);
	}
	return activities;
};

export const ACTIVITIES: readonly ListedActivity[] = assertSubActivitiesExist(
	Object.entries(activityFiles).map(([path, data]) => ({
		...activitySchema.parse(data),
		id: activityIdFromPath(path),
	})),
);
