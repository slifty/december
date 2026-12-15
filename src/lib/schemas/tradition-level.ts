import { z } from "zod";

const MIN_TRADITION_LEVEL = 0;
export const MAX_TRADITION_LEVEL = 5;

export const traditionLevelSchema = z
	.int()
	.min(MIN_TRADITION_LEVEL)
	.max(MAX_TRADITION_LEVEL);
