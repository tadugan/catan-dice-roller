import { describe, expect, it } from "vitest";
import {
	barbarianCount,
	progressDistribution,
	resourceDistribution,
} from "#/lib/stats.ts";
import type { Roll } from "#/types.ts";

function roll(partial: Partial<Roll>): Roll {
	return { red: 1, yellow: 1, timestamp: 0, ...partial };
}

describe("resourceDistribution", () => {
	it("returns 11 buckets labeled 2-12 with zero counts for no rolls", () => {
		const distribution = resourceDistribution([]);
		expect(distribution).toHaveLength(11);
		expect(distribution[0].label).toBe("2");
		expect(distribution[10].label).toBe("12");
		expect(distribution.every((entry) => entry.actual === 0)).toBe(true);
	});

	it("counts rolls by their sum", () => {
		const distribution = resourceDistribution([
			roll({ red: 3, yellow: 4 }),
			roll({ red: 1, yellow: 6 }),
			roll({ red: 6, yellow: 6 }),
		]);
		expect(distribution.find((entry) => entry.label === "7")?.actual).toBe(2);
		expect(distribution.find((entry) => entry.label === "12")?.actual).toBe(1);
	});

	it("computes expected counts from the 2d6 distribution", () => {
		const rolls = Array.from({ length: 36 }, () => roll({}));
		const distribution = resourceDistribution(rolls);
		expect(distribution.find((entry) => entry.label === "7")?.expected).toBe(6);
		expect(distribution.find((entry) => entry.label === "2")?.expected).toBe(1);
	});
});

describe("progressDistribution", () => {
	it("returns 18 buckets (yellow, green, blue x 1-6)", () => {
		const distribution = progressDistribution([]);
		expect(distribution).toHaveLength(18);
		expect(distribution[0]).toMatchObject({ color: "yellow", value: 1 });
		expect(distribution[17]).toMatchObject({ color: "blue", value: 6 });
	});

	it("counts color rolls by red die value and ignores barbarians", () => {
		const distribution = progressDistribution([
			roll({ red: 3, progress: "blue" }),
			roll({ red: 3, progress: "blue" }),
			roll({ red: 5, progress: "yellow" }),
			roll({ red: 2, progress: "barbarian" }),
		]);
		const blue3 = distribution.find(
			(entry) => entry.color === "blue" && entry.value === 3,
		);
		const yellow5 = distribution.find(
			(entry) => entry.color === "yellow" && entry.value === 5,
		);
		expect(blue3?.actual).toBe(2);
		expect(yellow5?.actual).toBe(1);
		const totalCounted = distribution.reduce(
			(sum, entry) => sum + entry.actual,
			0,
		);
		expect(totalCounted).toBe(3);
	});

	it("expects each combo 1/36 of the time", () => {
		const rolls = Array.from({ length: 72 }, () => roll({}));
		const distribution = progressDistribution(rolls);
		expect(distribution[0].expected).toBe(2);
	});
});

describe("barbarianCount", () => {
	it("counts barbarian faces and expects half of all rolls", () => {
		const result = barbarianCount([
			roll({ progress: "barbarian" }),
			roll({ progress: "barbarian" }),
			roll({ progress: "green" }),
			roll({ progress: "blue" }),
		]);
		expect(result.actual).toBe(2);
		expect(result.expected).toBe(2);
	});
});
