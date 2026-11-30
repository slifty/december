import { z } from "zod";

export const activityTypeSchema = z.enum([
	"flexible",
	"narrowly-scheduled",
	"ongoing",
	"ad-hoc",
]);

export type ActivityType = z.infer<typeof activityTypeSchema>;
