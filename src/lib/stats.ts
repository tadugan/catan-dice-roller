import { resourceNumber } from "#/lib/dice.ts";
import { PROGRESS_COLORS, type ProgressColor, type Roll } from "#/types.ts";

export interface DistributionEntry {
	label: string;
	actual: number;
	expected: number;
}

export interface ProgressDistributionEntry extends DistributionEntry {
	color: ProgressColor;
	value: number;
}

/** Ways to roll each sum 2-12 with two dice, out of 36. */
const WAYS_PER_SUM = [1, 2, 3, 4, 5, 6, 5, 4, 3, 2, 1];

export function resourceDistribution(rolls: Roll[]): DistributionEntry[] {
	const counts = new Array(11).fill(0);
	for (const roll of rolls) {
		counts[resourceNumber(roll) - 2]++;
	}
	return counts.map((actual, i) => ({
		label: String(i + 2),
		actual,
		expected: (rolls.length * WAYS_PER_SUM[i]) / 36,
	}));
}

/**
 * Distribution of progress values: each (color, red die value) combo.
 * A combo has probability 1/6 (color face) x 1/6 (red value) = 1/36.
 * Barbarian rolls are excluded; see barbarianCount.
 */
export function progressDistribution(
	rolls: Roll[],
): ProgressDistributionEntry[] {
	const entries: ProgressDistributionEntry[] = PROGRESS_COLORS.flatMap(
		(color) =>
			[1, 2, 3, 4, 5, 6].map((value) => ({
				label: `${color[0].toUpperCase()}${value}`,
				color,
				value,
				actual: 0,
				expected: rolls.length / 36,
			})),
	);
	for (const roll of rolls) {
		if (!roll.progress || roll.progress === "barbarian") continue;
		const index = PROGRESS_COLORS.indexOf(roll.progress) * 6 + (roll.red - 1);
		entries[index].actual++;
	}
	return entries;
}

export function barbarianCount(rolls: Roll[]): {
	actual: number;
	expected: number;
} {
	const actual = rolls.filter((roll) => roll.progress === "barbarian").length;
	return { actual, expected: rolls.length / 2 };
}
