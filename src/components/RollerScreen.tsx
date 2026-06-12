import { ChartColumn, ChevronLeft, Dices } from "lucide-react";
import { useState } from "react";
import { NumberDie, ProgressDie } from "#/components/DieFace.tsx";
import { resourceNumber, rollDice } from "#/lib/dice.ts";
import type { GameSave, Roll } from "#/types.ts";

interface RollerScreenProps {
	save: GameSave;
	onRoll: (roll: Roll) => void;
	onBack: () => void;
	onShowStats: () => void;
}

const PROGRESS_TEXT = {
	yellow: "text-yellow-400",
	green: "text-green-400",
	blue: "text-blue-400",
};

export function RollerScreen({
	save,
	onRoll,
	onBack,
	onShowStats,
}: RollerScreenProps) {
	// Local echo of the latest roll so the screen starts blank each visit.
	const [latest, setLatest] = useState<Roll>();

	function handleRoll() {
		const roll = rollDice(save.mode);
		setLatest(roll);
		onRoll(roll);
	}

	return (
		<div className="flex flex-1 flex-col py-4">
			<header className="flex items-center justify-between">
				<button
					type="button"
					aria-label="Back to saved games"
					onClick={onBack}
					className="flex size-12 items-center justify-center rounded-xl bg-stone-800 active:bg-stone-700"
				>
					<ChevronLeft className="size-6" aria-hidden />
				</button>
				<div className="min-w-0 px-2 text-center">
					<h1 className="truncate font-semibold text-lg">{save.name}</h1>
					<p className="text-sm text-stone-400">Roll {save.rolls.length + 1}</p>
				</div>
				<button
					type="button"
					aria-label="Show statistics"
					onClick={onShowStats}
					className="flex size-12 items-center justify-center rounded-xl bg-stone-800 active:bg-stone-700"
				>
					<ChartColumn className="size-6" aria-hidden />
				</button>
			</header>

			<div className="flex flex-1 flex-col items-center justify-center gap-8">
				{latest ? (
					<>
						<div className="flex items-center gap-4">
							<NumberDie value={latest.red} color="red" />
							<NumberDie value={latest.yellow} color="yellow" />
							{latest.progress && <ProgressDie face={latest.progress} />}
						</div>
						<div className="text-center">
							<p className="text-sm text-stone-400 uppercase tracking-wide">
								Resource Number
							</p>
							<p className="font-bold text-8xl tabular-nums">
								{resourceNumber(latest)}
							</p>
						</div>
						{latest.progress && (
							<div className="text-center">
								<p className="text-sm text-stone-400 uppercase tracking-wide">
									Progress
								</p>
								{latest.progress === "barbarian" ? (
									<p className="font-bold text-3xl text-red-400">
										Barbarians advance!
									</p>
								) : (
									<p
										className={`font-bold text-3xl capitalize ${PROGRESS_TEXT[latest.progress]}`}
									>
										{latest.progress} {latest.red}
									</p>
								)}
							</div>
						)}
					</>
				) : (
					<p className="text-stone-500">Press Roll to get started</p>
				)}
			</div>

			<button
				type="button"
				onClick={handleRoll}
				className="mb-2 flex w-full items-center justify-center gap-3 rounded-2xl bg-amber-500 py-5 font-bold text-2xl text-stone-900 shadow-lg active:bg-amber-400"
			>
				<Dices className="size-8" aria-hidden />
				Roll
			</button>
		</div>
	);
}
