const JSON_EXTENSION = ".json";

export const idFromPath = (path: string): string =>
	path.slice(path.lastIndexOf("/") + 1, -JSON_EXTENSION.length);
