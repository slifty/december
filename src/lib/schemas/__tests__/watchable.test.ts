import { describe, expect, it } from "vitest";
import { watchableSchema } from "../watchable.ts";

const validWatchable = {
	title: "TEST watchable",
	releaseYear: 1966,
	durationMinutes: 26,
	traditionLevel: 5,
	phases: ["growing-anticipation", "the-season"],
	sweetSpot: { relativeTo: "12-25", fromDays: -10, toDays: -1 },
	timesOfDay: ["evening"],
};

describe("watchableSchema", () => {
	it("accepts a complete watchable", () => {
		expect(watchableSchema.safeParse(validWatchable).success).toBe(true);
	});

	it("accepts a watchable with only the required fields", () => {
		expect(
			watchableSchema.safeParse({
				title: "TEST watchable",
				traditionLevel: 1,
				phases: ["the-season"],
			}).success,
		).toBe(true);
	});

	it("rejects a tradition level above the scale", () => {
		expect(
			watchableSchema.safeParse({ ...validWatchable, traditionLevel: 6 })
				.success,
		).toBe(false);
	});

	it("rejects unknown fields", () => {
		expect(
			watchableSchema.safeParse({ ...validWatchable, watched: true }).success,
		).toBe(false);
	});
});
