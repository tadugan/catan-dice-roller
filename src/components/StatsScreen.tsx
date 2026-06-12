import { ChevronLeft, Swords } from "lucide-react";
import {
	Bar,
	Cell,
	ComposedChart,
	Line,
	ResponsiveContainer,
	Tooltip,
	XAxis,
	YAxis,
} from "recharts";
import {
	barbarianCount,
	progressDistribution,
	resourceDistribution,
} from "#/lib/stats.ts";
import type { GameSave, ProgressColor } from "#/types.ts";

interface StatsScreenProps {
	save: GameSave;
	onBack: () => void;
}

const PROGRESS_BAR_COLORS: Record<ProgressColor, string> = {
	yellow: "#facc15",
	green: "#16a34a",
	blue: "#2563eb",
};

export function StatsScreen({ save, onBack }: StatsScreenProps) {
	const isCK = save.mode === "cities-knights";
	const resources = resourceDistribution(save.rolls);
	const progress = isCK ? progressDistribution(save.rolls) : [];
	const barbarians = isCK ? barbarianCount(save.rolls) : undefined;

	return (
		<div className="flex flex-1 flex-col gap-6 py-4">
			<header className="flex items-center gap-3">
				<button
					type="button"
					aria-label="Back to dice roller"
					onClick={onBack}
					className="flex size-12 items-center justify-center rounded-xl bg-stone-800 active:bg-stone-700"
				>
					<ChevronLeft className="size-6" aria-hidden />
				</button>
				<div className="min-w-0">
					<h1 className="truncate font-semibold text-lg">{save.name}</h1>
					<p className="text-sm text-stone-400">
						Statistics · {save.rolls.length} roll
						{save.rolls.length === 1 ? "" : "s"}
					</p>
				</div>
			</header>

			<section className="rounded-2xl bg-stone-800 p-4">
				<h2 className="mb-1 font-semibold text-base">Resource Numbers</h2>
				<p className="mb-3 text-sm text-stone-400">
					Actual rolls vs. expected distribution
				</p>
				<div className="h-56">
					<ResponsiveContainer>
						<ComposedChart data={resources} margin={{ left: -28, right: 4 }}>
							<XAxis
								dataKey="label"
								stroke="#a8a29e"
								tickLine={false}
								fontSize={12}
							/>
							<YAxis
								stroke="#a8a29e"
								tickLine={false}
								fontSize={12}
								allowDecimals={false}
							/>
							<Tooltip
								contentStyle={{
									backgroundColor: "#292524",
									border: "none",
									borderRadius: "0.5rem",
									color: "#f5f5f4",
								}}
								formatter={(value) =>
									typeof value === "number" ? value.toFixed(1) : value
								}
							/>
							<Bar dataKey="actual" fill="#f59e0b" radius={[4, 4, 0, 0]} />
							<Line
								dataKey="expected"
								stroke="#f5f5f4"
								strokeDasharray="4 4"
								dot={false}
							/>
						</ComposedChart>
					</ResponsiveContainer>
				</div>
			</section>

			{isCK && (
				<section className="rounded-2xl bg-stone-800 p-4">
					<h2 className="mb-1 font-semibold text-base">Progress Values</h2>
					<p className="mb-3 text-sm text-stone-400">
						Progress die color + red die value
					</p>
					<div className="h-56">
						<ResponsiveContainer>
							<ComposedChart data={progress} margin={{ left: -28, right: 4 }}>
								<XAxis
									dataKey="label"
									stroke="#a8a29e"
									tickLine={false}
									fontSize={10}
									interval={0}
								/>
								<YAxis
									stroke="#a8a29e"
									tickLine={false}
									fontSize={12}
									allowDecimals={false}
								/>
								<Tooltip
									contentStyle={{
										backgroundColor: "#292524",
										border: "none",
										borderRadius: "0.5rem",
										color: "#f5f5f4",
									}}
									formatter={(value) =>
										typeof value === "number" ? value.toFixed(1) : value
									}
								/>
								<Bar dataKey="actual" radius={[4, 4, 0, 0]}>
									{progress.map((entry) => (
										<Cell
											key={entry.label}
											fill={PROGRESS_BAR_COLORS[entry.color]}
										/>
									))}
								</Bar>
								<Line
									dataKey="expected"
									stroke="#f5f5f4"
									strokeDasharray="4 4"
									dot={false}
								/>
							</ComposedChart>
						</ResponsiveContainer>
					</div>
				</section>
			)}

			{barbarians && (
				<section className="flex items-center gap-4 rounded-2xl bg-stone-800 p-4">
					<Swords className="size-8 text-red-400" aria-hidden />
					<div>
						<h2 className="font-semibold text-base">Barbarian Rolls</h2>
						<p className="text-sm text-stone-400">
							{barbarians.actual} rolled · {barbarians.expected.toFixed(1)}{" "}
							expected
						</p>
					</div>
				</section>
			)}
		</div>
	);
}
