export type GameMode = "base" | "cities-knights";

export type ProgressFace = "barbarian" | "yellow" | "green" | "blue";

export type ProgressColor = Exclude<ProgressFace, "barbarian">;

export interface Roll {
	/** Red die, 1-6. Also pairs with the progress die for the progress value. */
	red: number;
	/** Yellow die, 1-6. */
	yellow: number;
	/** Progress die face; only present in cities-knights games. */
	progress?: ProgressFace;
	timestamp: number;
}

export interface GameSave {
	id: string;
	name: string;
	mode: GameMode;
	createdAt: number;
	rolls: Roll[];
}

export const PROGRESS_COLORS: ProgressColor[] = ["yellow", "green", "blue"];
