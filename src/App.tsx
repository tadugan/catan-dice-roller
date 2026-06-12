import { useState } from "react";
import { RollerScreen } from "#/components/RollerScreen.tsx";
import { SaveListScreen } from "#/components/SaveListScreen.tsx";
import { StatsScreen } from "#/components/StatsScreen.tsx";
import { useSaves } from "#/hooks/useSaves.ts";

type Screen =
	| { name: "saves" }
	| { name: "roll"; saveId: string }
	| { name: "stats"; saveId: string };

export function App() {
	const [screen, setScreen] = useState<Screen>({ name: "saves" });
	const { saves, createSave, deleteSave, addRoll } = useSaves();

	const activeSave =
		screen.name === "saves"
			? undefined
			: saves.find((save) => save.id === screen.saveId);

	// A deleted/missing save falls back to the save list.
	if (screen.name !== "saves" && !activeSave) {
		setScreen({ name: "saves" });
		return null;
	}

	return (
		<div className="min-h-dvh bg-stone-900 text-stone-100">
			<div className="mx-auto flex min-h-dvh max-w-md flex-col px-4 pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)]">
				{screen.name === "saves" && (
					<SaveListScreen
						saves={saves}
						onCreate={(name, mode) => {
							const save = createSave(name, mode);
							setScreen({ name: "roll", saveId: save.id });
						}}
						onOpen={(saveId) => setScreen({ name: "roll", saveId })}
						onDelete={deleteSave}
					/>
				)}
				{screen.name === "roll" && activeSave && (
					<RollerScreen
						save={activeSave}
						onRoll={(roll) => addRoll(activeSave.id, roll)}
						onBack={() => setScreen({ name: "saves" })}
						onShowStats={() =>
							setScreen({ name: "stats", saveId: activeSave.id })
						}
					/>
				)}
				{screen.name === "stats" && activeSave && (
					<StatsScreen
						save={activeSave}
						onBack={() => setScreen({ name: "roll", saveId: activeSave.id })}
					/>
				)}
			</div>
		</div>
	);
}
