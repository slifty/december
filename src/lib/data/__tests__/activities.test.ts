import { describe, expect, it } from "vitest";
import { activitySchema } from "../../schemas/activity.ts";
import {
	ACTIVITIES,
	activityIdFromPath,
	findSubActivities,
} from "../activities.ts";
import type { ListedActivity } from "../activities.ts";

const testActivity = (
	id: string,
	subActivities: string[] = [],
): ListedActivity => ({
	...activitySchema.parse({
		title: `TEST ${id}`,
		category: "home",
		participants: ["duey-schultzes"],
		traditionLevel: 1,
		phases: ["the-season"],
		subActivities,
	}),
	id,
});

describe("ACTIVITIES", () => {
	it("loads the activity files", () => {
		expect(ACTIVITIES.length).toBeGreaterThan(0);
	});
});

describe("activityIdFromPath", () => {
	it("uses the file name without its extension", () => {
		expect(activityIdFromPath("./activities/test-activity.json")).toBe(
			"test-activity",
		);
	});
});

describe("findSubActivities", () => {
	it("finds the listed activities in the order they are listed", () => {
		const parent = testActivity("TEST-1", ["TEST-3", "TEST-2"]);
		const second = testActivity("TEST-2");
		const third = testActivity("TEST-3");
		expect(findSubActivities(parent, [parent, second, third])).toEqual([
			third,
			second,
		]);
	});

	it("finds nothing for an activity without sub-activities", () => {
		const activity = testActivity("TEST-1");
		expect(findSubActivities(activity, [activity])).toEqual([]);
	});

	it("rejects a sub-activity that does not exist", () => {
		const parent = testActivity("TEST-1", ["TEST-2"]);
		expect(() => findSubActivities(parent, [parent])).toThrow("TEST-2");
	});

	it("rejects an activity listing itself", () => {
		const parent = testActivity("TEST-1", ["TEST-1"]);
		expect(() => findSubActivities(parent, [parent])).toThrow("TEST-1");
	});
});
