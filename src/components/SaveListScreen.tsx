import { Dices, Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import type { GameMode, GameSave } from "#/types.ts";

interface SaveListScreenProps {
	saves: GameSave[];
	onCreate: (name: string, mode: GameMode) => void;
	onOpen: (saveId: string) => void;
	onDelete: (saveId: string) => void;
}

export function SaveListScreen({
	saves,
	onCreate,
	onOpen,
	onDelete,
}: SaveListScreenProps) {
	const [name, setName] = useState("");
	const [mode, setMode] = useState<GameMode>("base");

	function handleCreate() {
		onCreate(name.trim() || defaultName(), mode);
	}

	function defaultName() {
		return `Game ${new Date().toLocaleDateString()}`;
	}

	return (
		<div className="flex flex-1 flex-col gap-6 py-6">
			<header className="flex items-center gap-3">
				<Dices className="size-8 text-amber-400" aria-hidden />
				<h1 className="font-bold text-2xl">Catan Dice Roller</h1>
			</header>

			<section className="rounded-2xl bg-stone-800 p-4">
				<h2 className="mb-3 font-semibold text-lg text-stone-300">New Game</h2>
				<input
					className="mb-3 w-full rounded-xl bg-stone-700 px-4 py-3 text-base placeholder-stone-400 outline-none focus:ring-2 focus:ring-amber-400"
					placeholder={defaultName()}
					value={name}
					onChange={(event) => setName(event.target.value)}
				/>
				<div className="mb-3 grid grid-cols-2 gap-2">
					<ModeButton
						label="Catan"
						selected={mode === "base"}
						onClick={() => setMode("base")}
					/>
					<ModeButton
						label="Cities & Knights"
						selected={mode === "cities-knights"}
						onClick={() => setMode("cities-knights")}
					/>
				</div>
				<button
					type="button"
					onClick={handleCreate}
					className="flex w-full items-center justify-center gap-2 rounded-xl bg-amber-500 py-3 font-semibold text-base text-stone-900 active:bg-amber-400"
				>
					<Plus className="size-5" aria-hidden />
					Start Game
				</button>
			</section>

			<section className="flex flex-col gap-2">
				<h2 className="font-semibold text-lg text-stone-300">Saved Games</h2>
				{saves.length === 0 && (
					<p className="py-4 text-center text-stone-500">
						No saved games yet — start one above.
					</p>
				)}
				{saves.map((save) => (
					<SaveRow
						key={save.id}
						save={save}
						onOpen={() => onOpen(save.id)}
						onDelete={() => onDelete(save.id)}
					/>
				))}
			</section>
		</div>
	);
}

function ModeButton({
	label,
	selected,
	onClick,
}: {
	label: string;
	selected: boolean;
	onClick: () => void;
}) {
	return (
		<button
			type="button"
			onClick={onClick}
			className={`rounded-xl py-3 font-medium text-sm ${
				selected
					? "bg-amber-500 text-stone-900"
					: "bg-stone-700 text-stone-300 active:bg-stone-600"
			}`}
		>
			{label}
		</button>
	);
}

function SaveRow({
	save,
	onOpen,
	onDelete,
}: {
	save: GameSave;
	onOpen: () => void;
	onDelete: () => void;
}) {
	const [confirming, setConfirming] = useState(false);

	return (
		<div className="flex items-stretch gap-2">
			<button
				type="button"
				onClick={onOpen}
				className="flex flex-1 flex-col rounded-xl bg-stone-800 px-4 py-3 text-left active:bg-stone-700"
			>
				<span className="font-semibold text-base">{save.name}</span>
				<span className="text-sm text-stone-400">
					{save.mode === "cities-knights" ? "Cities & Knights" : "Catan"}
					{" · "}
					{save.rolls.length} roll{save.rolls.length === 1 ? "" : "s"}
					{" · "}
					{new Date(save.createdAt).toLocaleDateString()}
				</span>
			</button>
			{confirming ? (
				<button
					type="button"
					onClick={onDelete}
					className="min-w-20 rounded-xl bg-red-600 px-3 font-semibold text-sm active:bg-red-500"
				>
					Delete?
				</button>
			) : (
				<button
					type="button"
					aria-label={`Delete ${save.name}`}
					onClick={() => setConfirming(true)}
					className="flex min-w-12 items-center justify-center rounded-xl bg-stone-800 text-stone-400 active:bg-stone-700"
				>
					<Trash2 className="size-5" aria-hidden />
				</button>
			)}
		</div>
	);
}
