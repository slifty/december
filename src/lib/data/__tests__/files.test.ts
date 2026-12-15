import { describe, expect, it } from "vitest";
import { idFromPath } from "../files.ts";

describe("idFromPath", () => {
	it("uses the file name without its extension", () => {
		expect(idFromPath("./activities/test-activity.json")).toBe("test-activity");
	});
});
