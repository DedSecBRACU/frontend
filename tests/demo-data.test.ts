import { describe, expect, it } from "vitest";
import {
	AI_WARNING_SECOND,
	CYCLE_SECONDS,
	LEGACY_TRIP_SECOND,
	legacyTrips,
	riskAt,
	riskLevel,
	sampleAt,
} from "@/lib/demo-data";

describe("demo scenario", () => {
	it("starts healthy with no legacy alarm", () => {
		expect(legacyTrips(sampleAt(0))).toHaveLength(0);
		expect(riskLevel(riskAt(0))).toBe("normal");
	});

	it("warns before the legacy alarm trips", () => {
		expect(AI_WARNING_SECOND).toBeLessThan(LEGACY_TRIP_SECOND);
		expect(LEGACY_TRIP_SECOND).toBeLessThan(CYCLE_SECONDS);
	});

	it("ends the cycle with a likely fault", () => {
		expect(riskLevel(riskAt(CYCLE_SECONDS - 1))).toBe("fault");
	});
});
