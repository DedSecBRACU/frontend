import { describe, expect, it } from "vitest";
import {
	AI_WARNING_SECOND,
	CYCLE_SECONDS,
	riskAt,
	riskLevel,
	SCADA_TRIP_SECOND,
	sampleAt,
	scadaTrips,
} from "@/lib/demo-data";

describe("demo scenario", () => {
	it("starts healthy with no SCADA alarm", () => {
		expect(scadaTrips(sampleAt(0))).toHaveLength(0);
		expect(riskLevel(riskAt(0))).toBe("normal");
	});

	it("warns before the SCADA alarm trips", () => {
		expect(AI_WARNING_SECOND).toBeLessThan(SCADA_TRIP_SECOND);
		expect(SCADA_TRIP_SECOND).toBeLessThan(CYCLE_SECONDS);
	});

	it("ends the cycle with a likely fault", () => {
		expect(riskLevel(riskAt(CYCLE_SECONDS - 1))).toBe("fault");
	});
});
