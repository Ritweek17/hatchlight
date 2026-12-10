import { describe, expect, test } from "bun:test";
import { createTranslator } from "@hatchlight/i18n";
import { duration, remaining, usd } from "./format";
import en from "./locales/en.json";

const i18n = createTranslator("en", en);

describe("duration", () => {
	test("formats sub-minute durations to one decimal place", () => {
		expect(duration(i18n, 0)).toBe("0.0s");
		expect(duration(i18n, -500)).toBe("0.0s");
		expect(duration(i18n, 4200)).toBe("4.2s");
	});

	test("formats minute-long durations as minutes and seconds", () => {
		expect(duration(i18n, 60_000)).toBe("1m 0s");
		expect(duration(i18n, 125_000)).toBe("2m 5s");
	});
});

describe("usd", () => {
	test("uses three decimal places for small amounts", () => {
		expect(usd(i18n, 0.004)).toBe("$0.004");
	});

	test("uses two decimal places for amounts of ten cents and above", () => {
		expect(usd(i18n, 0.1)).toBe("$0.10");
		expect(usd(i18n, 1.5)).toBe("$1.50");
	});
});

describe("remaining", () => {
	test("uses the under-a-minute message below one minute", () => {
		expect(remaining(i18n, 0)).toBe("less than a minute left");
		expect(remaining(i18n, 59)).toBe("less than a minute left");
	});

	test("rounds durations under an hour to minutes", () => {
		expect(remaining(i18n, 60)).toBe("1 min left");
		expect(remaining(i18n, 120)).toBe("2 min left");
	});

	test("formats durations of an hour or more as hours and minutes", () => {
		expect(remaining(i18n, 3600)).toBe("1 h 0 min left");
		expect(remaining(i18n, 5400)).toBe("1 h 30 min left");
	});
});
