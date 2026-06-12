import { Castle, Swords } from "lucide-react";
import type { ProgressFace } from "#/types.ts";

// Pip positions per die value, as [row, col] in a 3x3 grid.
const PIP_LAYOUTS: [number, number][][] = [
	[[1, 1]],
	[
		[0, 2],
		[2, 0],
	],
	[
		[0, 2],
		[1, 1],
		[2, 0],
	],
	[
		[0, 0],
		[0, 2],
		[2, 0],
		[2, 2],
	],
	[
		[0, 0],
		[0, 2],
		[1, 1],
		[2, 0],
		[2, 2],
	],
	[
		[0, 0],
		[0, 2],
		[1, 0],
		[1, 2],
		[2, 0],
		[2, 2],
	],
];

export function NumberDie({
	value,
	color,
}: {
	value: number;
	color: "red" | "yellow";
}) {
	const colors =
		color === "red"
			? "bg-red-600 text-red-50"
			: "bg-yellow-400 text-yellow-950";
	return (
		<div
			role="img"
			aria-label={`${color} die: ${value}`}
			className={`grid size-20 grid-cols-3 grid-rows-3 place-items-center rounded-2xl p-3 shadow-lg ${colors}`}
		>
			{PIP_LAYOUTS[value - 1].map(([row, col]) => (
				<span
					key={`${row}-${col}`}
					className="size-3 rounded-full bg-current"
					style={{ gridRow: row + 1, gridColumn: col + 1 }}
				/>
			))}
		</div>
	);
}

const PROGRESS_STYLES: Record<ProgressFace, string> = {
	barbarian: "bg-stone-950 text-red-400",
	yellow: "bg-yellow-400 text-yellow-950",
	green: "bg-green-600 text-green-50",
	blue: "bg-blue-600 text-blue-50",
};

export function ProgressDie({ face }: { face: ProgressFace }) {
	const Icon = face === "barbarian" ? Swords : Castle;
	return (
		<div
			role="img"
			aria-label={`progress die: ${face}`}
			className={`flex size-20 items-center justify-center rounded-2xl shadow-lg ${PROGRESS_STYLES[face]}`}
		>
			<Icon className="size-10" aria-hidden />
		</div>
	);
}
