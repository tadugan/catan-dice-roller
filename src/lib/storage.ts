import type { GameSave } from "#/types.ts";

const STORAGE_KEY = "catan-dice-roller:v1";

export function loadSaves(): GameSave[] {
	try {
		const raw = localStorage.getItem(STORAGE_KEY);
		if (!raw) return [];
		const parsed = JSON.parse(raw);
		if (!Array.isArray(parsed?.saves)) return [];
		return parsed.saves.filter(
			(save: GameSave) =>
				typeof save?.id === "string" &&
				typeof save?.name === "string" &&
				(save?.mode === "base" || save?.mode === "cities-knights") &&
				Array.isArray(save?.rolls),
		);
	} catch {
		return [];
	}
}

export function saveSaves(saves: GameSave[]): void {
	localStorage.setItem(STORAGE_KEY, JSON.stringify({ saves }));
}
