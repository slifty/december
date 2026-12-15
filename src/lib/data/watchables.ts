import { watchableSchema } from "../schemas/watchable.ts";
import { idFromPath } from "./files.ts";
import type { Watchable } from "../schemas/watchable.ts";

export type ListedWatchable = Watchable & { readonly id: string };

const watchableFiles = import.meta.glob<unknown>("./watchables/*.json", {
	eager: true,
	import: "default",
});

const byTraditionThenTitle = (a: Watchable, b: Watchable): number =>
	a.traditionLevel === b.traditionLevel
		? a.title.localeCompare(b.title)
		: b.traditionLevel - a.traditionLevel;

export const sortWatchables = (
	watchables: readonly ListedWatchable[],
): readonly ListedWatchable[] => watchables.toSorted(byTraditionThenTitle);

export const WATCHABLES: readonly ListedWatchable[] = sortWatchables(
	Object.entries(watchableFiles).map(([path, data]) => ({
		...watchableSchema.parse(data),
		id: idFromPath(path),
	})),
);
