import { describe, expect, it } from "vitest";
import {
	resourceNumber,
	rollD6,
	rollDice,
	rollProgressDie,
} from "#/lib/dice.ts";

describe("rollD6", () => {
	it("always returns an integer from 1 to 6", () => {
		for (let i = 0; i < 1000; i++) {
			const value = rollD6();
			expect(Number.isInteger(value)).toBe(true);
			expect(value).toBeGreaterThanOrEqual(1);
			expect(value).toBeLessThanOrEqual(6);
		}
	});
});

describe("rollProgressDie", () => {
	it("only returns valid faces", () => {
		const faces = new Set(["barbarian", "yellow", "green", "blue"]);
		for (let i = 0; i < 1000; i++) {
			expect(faces.has(rollProgressDie())).toBe(true);
		}
	});

	it("rolls barbarian roughly half the time", () => {
		let barbarians = 0;
		const total = 10000;
		for (let i = 0; i < total; i++) {
			if (rollProgressDie() === "barbarian") barbarians++;
		}
		expect(barbarians / total).toBeGreaterThan(0.4);
		expect(barbarians / total).toBeLessThan(0.6);
	});
});

describe("rollDice", () => {
	it("omits the progress die in base games", () => {
		const roll = rollDice("base");
		expect(roll.progress).toBeUndefined();
		expect(roll.red).toBeGreaterThanOrEqual(1);
		expect(roll.yellow).toBeGreaterThanOrEqual(1);
	});

	it("includes the progress die in cities-knights games", () => {
		const roll = rollDice("cities-knights");
		expect(roll.progress).toBeDefined();
	});
});

describe("resourceNumber", () => {
	it("sums the red and yellow dice", () => {
		expect(resourceNumber({ red: 3, yellow: 5, timestamp: 0 })).toBe(8);
	});
});
