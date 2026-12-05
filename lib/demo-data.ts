export const CYCLE_SECONDS = 120;
export const PLANT_MINUTES_PER_SECOND = 3;

export type TagKey =
	| "waterFlow"
	| "waterTemp"
	| "pumpVibration"
	| "coilCurrent"
	| "power"
	| "powerFactor";

export type Tag = {
	key: TagKey;
	id: string;
	label: string;
	unit: string;
	decimals: number;
	min: number;
	max: number;
	legacyHigh?: number;
	legacyLow?: number;
};

export const TAGS: Tag[] = [
	{
		key: "waterFlow",
		id: "FT-201",
		label: "Coil cooling water flow",
		unit: "m³/h",
		decimals: 1,
		min: 25,
		max: 48,
		legacyLow: 30,
	},
	{
		key: "waterTemp",
		id: "TT-202",
		label: "Coil cooling water outlet",
		unit: "°C",
		decimals: 1,
		min: 30,
		max: 62,
		legacyHigh: 55,
	},
	{
		key: "pumpVibration",
		id: "VT-201",
		label: "Pump P-201 vibration",
		unit: "mm/s",
		decimals: 2,
		min: 0,
		max: 9,
		legacyHigh: 7.1,
	},
	{
		key: "coilCurrent",
		id: "IT-101",
		label: "Coil current",
		unit: "A",
		decimals: 0,
		min: 2800,
		max: 3500,
		legacyHigh: 3450,
	},
	{
		key: "power",
		id: "JT-101",
		label: "Furnace power",
		unit: "kW",
		decimals: 0,
		min: 4600,
		max: 6000,
		legacyHigh: 5900,
	},
	{
		key: "powerFactor",
		id: "PF-101",
		label: "Power factor",
		unit: "",
		decimals: 3,
		min: 0.8,
		max: 1,
		legacyLow: 0.82,
	},
];

export type Sample = Record<TagKey, number>;

function jitter(t: number, salt: number) {
	const x = Math.sin(t * 12.9898 + salt * 78.233) * 43758.5453;
	return x - Math.floor(x) - 0.5;
}

function clamp(value: number, low: number, high: number) {
	return Math.min(high, Math.max(low, value));
}

function smoothstep(edge0: number, edge1: number, x: number) {
	const k = clamp((x - edge0) / (edge1 - edge0), 0, 1);
	return k * k * (3 - 2 * k);
}

export function degradationAt(t: number) {
	return clamp((t - 30) / 70, 0, 1);
}

export function sampleAt(t: number): Sample {
	const d = degradationAt(t);
	const melt = Math.sin((t / CYCLE_SECONDS) * Math.PI * 2);
	return {
		waterFlow: 42 - 10 * d ** 1.4 + jitter(t, 1) * 0.8,
		waterTemp: 38 + 20 * d ** 2 + jitter(t, 2) * 0.6,
		pumpVibration: 2.1 + 4.6 * d ** 1.2 + jitter(t, 3) * 0.3,
		coilCurrent: 3120 + 70 * melt + 90 * d + jitter(t, 4) * 25,
		power: 5150 + 160 * melt + 260 * d + jitter(t, 5) * 40,
		powerFactor: 0.952 - 0.07 * d + jitter(t, 6) * 0.004,
	};
}

export function riskAt(t: number) {
	return Math.round(6 + 90 * smoothstep(32, 78, t) + jitter(t, 7) * 3);
}

export type RiskLevel = "normal" | "degrading" | "fault";

export function riskLevel(risk: number): RiskLevel {
	if (risk >= 70) return "fault";
	if (risk >= 35) return "degrading";
	return "normal";
}

export const RISK_LABEL: Record<RiskLevel, string> = {
	normal: "Normal",
	degrading: "Degrading",
	fault: "Fault likely",
};

export function legacyTrips(sample: Sample) {
	return TAGS.filter((tag) => {
		const value = sample[tag.key];
		if (tag.legacyHigh !== undefined && value > tag.legacyHigh) return true;
		if (tag.legacyLow !== undefined && value < tag.legacyLow) return true;
		return false;
	});
}

export function firstSecond(predicate: (t: number) => boolean) {
	for (let t = 0; t < CYCLE_SECONDS; t += 0.5) {
		if (predicate(t)) return t;
	}
	return CYCLE_SECONDS;
}

export const AI_WARNING_SECOND = firstSecond((t) => riskAt(t) >= 35);
export const LEGACY_TRIP_SECOND = firstSecond(
	(t) => legacyTrips(sampleAt(t)).length > 0,
);

export function plantLeadMinutes() {
	return Math.round(
		(LEGACY_TRIP_SECOND - AI_WARNING_SECOND) * PLANT_MINUTES_PER_SECOND,
	);
}

export function history(t: number, key: TagKey, points = 60, step = 0.5) {
	const values: number[] = [];
	for (let i = points - 1; i >= 0; i--) {
		const at = t - i * step;
		values.push(at < 0 ? sampleAt(0)[key] : sampleAt(at)[key]);
	}
	return values;
}

export function riskHistory(t: number, points = 60, step = 0.5) {
	const values: number[] = [];
	for (let i = points - 1; i >= 0; i--) {
		values.push(riskAt(Math.max(0, t - i * step)));
	}
	return values;
}

export function formatValue(tag: Tag, value: number) {
	return value.toFixed(tag.decimals);
}

export function formatBdt(value: number) {
	return `৳${Math.round(value).toLocaleString("en-IN")}`;
}
