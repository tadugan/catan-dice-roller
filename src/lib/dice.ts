import type { GameMode, ProgressFace, Roll } from "#/types.ts";

export function rollD6(): number {
	return Math.floor(Math.random() * 6) + 1;
}

/** 3 of 6 sides are barbarian; yellow, green, and blue get one side each. */
const PROGRESS_FACES: ProgressFace[] = [
	"barbarian",
	"barbarian",
	"barbarian",
	"yellow",
	"green",
	"blue",
];

export function rollProgressDie(): ProgressFace {
	return PROGRESS_FACES[rollD6() - 1];
}

export function rollDice(mode: GameMode): Roll {
	const roll: Roll = {
		red: rollD6(),
		yellow: rollD6(),
		timestamp: Date.now(),
	};
	if (mode === "cities-knights") {
		roll.progress = rollProgressDie();
	}
	return roll;
}

export function resourceNumber(roll: Roll): number {
	return roll.red + roll.yellow;
}
