import { z } from "zod";
import { categorySchema } from "./category.ts";
import { locationSchema } from "./location.ts";
import { sweetSpotSchema } from "./sweet-spot.ts";
import { timeOfDaySchema } from "./time-of-day.ts";

export const variantSchema = z.strictObject({
	name: z.string().min(1),
	description: z.string().min(1).optional(),
	category: categorySchema.optional(),
	location: locationSchema.optional(),
	estimatedCostDollars: z.int().nonnegative().optional(),
	estimatedMemberCostDollars: z.int().nonnegative().optional(),
	sweetSpot: sweetSpotSchema.optional(),
	timesOfDay: z.array(timeOfDaySchema).min(1).optional(),
});

export type Variant = z.infer<typeof variantSchema>;
