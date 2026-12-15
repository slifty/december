import { z } from "zod";
import { phaseIdSchema } from "./phase.ts";
import { sweetSpotSchema } from "./sweet-spot.ts";
import { timeOfDaySchema } from "./time-of-day.ts";
import { traditionLevelSchema } from "./tradition-level.ts";

const FIRST_FILM_YEAR = 1888;

export const watchableSchema = z.strictObject({
	title: z.string().min(1),
	description: z.string().min(1).optional(),
	releaseYear: z.int().min(FIRST_FILM_YEAR).optional(),
	durationMinutes: z.int().positive().optional(),
	traditionLevel: traditionLevelSchema,
	phases: z.array(phaseIdSchema),
	sweetSpot: sweetSpotSchema.optional(),
	timesOfDay: z.array(timeOfDaySchema).min(1).optional(),
});

export type Watchable = z.infer<typeof watchableSchema>;
