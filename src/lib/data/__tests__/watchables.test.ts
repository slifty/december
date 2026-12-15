import { describe, expect, it } from "vitest";
import { watchableSchema } from "../../schemas/watchable.ts";
import { WATCHABLES, sortWatchables } from "../watchables.ts";
import type { ListedWatchable } from "../watchables.ts";

const testWatchable = (
	id: string,
	traditionLevel: number,
): ListedWatchable => ({
	...watchableSchema.parse({
		title: `TEST ${id}`,
		traditionLevel,
		phases: ["the-season"],
	}),
	id,
});

describe("WATCHABLES", () => {
	it("loads the watchable files", () => {
		expect(WATCHABLES.length).toBeGreaterThan(0);
	});
});

describe("sortWatchables", () => {
	it("puts the most traditional first, then sorts by title", () => {
		const first = testWatchable("TEST-1", 2);
		const second = testWatchable("TEST-2", 5);
		const third = testWatchable("TEST-3", 2);
		expect(sortWatchables([third, first, second])).toEqual([
			second,
			first,
			third,
		]);
	});
});
