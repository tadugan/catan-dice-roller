import { ChartColumn, ChevronLeft, Dices } from "lucide-react";
import { useEffect, useRef, useState } from "react";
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

/** Touch screens require holding the button this long to avoid accidental rolls. */
const HOLD_TO_ROLL_MS = 500;

const isTouchDevice = window.matchMedia("(pointer: coarse)").matches;

export function RollerScreen({
	save,
	onRoll,
	onBack,
	onShowStats,
}: RollerScreenProps) {
	// Local echo of the latest roll so the screen starts blank each visit.
	const [latest, setLatest] = useState<Roll>();
	const [holding, setHolding] = useState(false);
	const holdTimer = useRef<number>(undefined);

	useEffect(() => () => window.clearTimeout(holdTimer.current), []);

	function handleRoll() {
		const roll = rollDice(save.mode);
		setLatest(roll);
		onRoll(roll);
	}

	function startHold() {
		setHolding(true);
		holdTimer.current = window.setTimeout(() => {
			setHolding(false);
			handleRoll();
		}, HOLD_TO_ROLL_MS);
	}

	function cancelHold() {
		window.clearTimeout(holdTimer.current);
		setHolding(false);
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
						<div className="text-center">
							<p className="text-sm text-stone-400 uppercase tracking-wide">
								Resource Number
							</p>
							<p className="font-bold text-8xl tabular-nums">
								{resourceNumber(latest)}
							</p>
						</div>
					</>
				) : (
					<p className="text-stone-500">Press Roll to get started</p>
				)}
			</div>

			<button
				type="button"
				// Touch requires a hold to roll; mouse/pen roll on release, and
				// keyboard activation arrives as a click with detail 0.
				onPointerDown={(event) => {
					if (event.pointerType === "touch") startHold();
				}}
				onPointerUp={(event) => {
					if (event.pointerType === "touch") cancelHold();
					else handleRoll();
				}}
				onPointerLeave={cancelHold}
				onPointerCancel={cancelHold}
				onClick={(event) => {
					if (event.detail === 0) handleRoll();
				}}
				onContextMenu={(event) => event.preventDefault()}
				className="relative mb-2 flex w-full touch-none items-center justify-center gap-3 overflow-hidden rounded-2xl bg-amber-500 py-5 font-bold text-2xl text-stone-900 shadow-lg active:bg-amber-400"
			>
				<span
					aria-hidden
					className="absolute inset-0 origin-left bg-amber-300"
					style={{
						transform: holding ? "scaleX(1)" : "scaleX(0)",
						transition: holding
							? `transform ${HOLD_TO_ROLL_MS}ms linear`
							: "none",
					}}
				/>
				<span className="relative flex items-center gap-3">
					<Dices className="size-8" aria-hidden />
					{holding ? "Hold…" : isTouchDevice ? "Roll (Hold)" : "Roll"}
				</span>
			</button>
		</div>
	);
}
