import { z } from "zod";
import { monthDaySchema } from "../dates.ts";

export const sweetSpotSchema = z
	.strictObject({
		relativeTo: monthDaySchema,
		fromDays: z.int(),
		toDays: z.int(),
	})
	.refine((sweetSpot) => sweetSpot.fromDays <= sweetSpot.toDays, {
		message: "fromDays must not be after toDays",
	});

export type SweetSpot = z.infer<typeof sweetSpotSchema>;
