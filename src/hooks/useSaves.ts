import { useState } from "react";
import { loadSaves, saveSaves } from "#/lib/storage.ts";
import type { GameMode, GameSave, Roll } from "#/types.ts";

export function useSaves() {
	const [saves, setSaves] = useState<GameSave[]>(loadSaves);

	function update(next: GameSave[]) {
		setSaves(next);
		saveSaves(next);
	}

	function createSave(name: string, mode: GameMode): GameSave {
		const save: GameSave = {
			id: crypto.randomUUID(),
			name,
			mode,
			createdAt: Date.now(),
			rolls: [],
		};
		update([save, ...saves]);
		return save;
	}

	function deleteSave(id: string) {
		update(saves.filter((save) => save.id !== id));
	}

	function addRoll(id: string, roll: Roll) {
		update(
			saves.map((save) =>
				save.id === id ? { ...save, rolls: [...save.rolls, roll] } : save,
			),
		);
	}

	return { saves, createSave, deleteSave, addRoll };
}
