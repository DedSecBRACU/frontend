export type Alarm = {
	time: string;
	tag: string;
	message: string;
	priority: "high" | "medium" | "low";
	group: "cooling" | "power" | "furnace" | "auxiliary";
};

const templates: Omit<Alarm, "time">[] = [
	{
		tag: "FT-201",
		message: "Cooling water flow LOW",
		priority: "high",
		group: "cooling",
	},
	{
		tag: "TT-202",
		message: "Cooling water outlet temp HIGH",
		priority: "high",
		group: "cooling",
	},
	{
		tag: "VT-201",
		message: "Pump P-201 vibration HIGH",
		priority: "medium",
		group: "cooling",
	},
	{
		tag: "PT-203",
		message: "Cooling loop pressure LOW",
		priority: "medium",
		group: "cooling",
	},
	{
		tag: "TT-204",
		message: "Coil segment 3 temp HIGH",
		priority: "high",
		group: "furnace",
	},
	{
		tag: "TT-205",
		message: "Coil segment 4 temp HIGH",
		priority: "high",
		group: "furnace",
	},
	{
		tag: "IF2-TRIP",
		message: "Furnace IF-2 thermal protection",
		priority: "high",
		group: "furnace",
	},
	{
		tag: "INV-FLT",
		message: "Inverter output limited",
		priority: "medium",
		group: "power",
	},
	{
		tag: "PF-101",
		message: "Power factor LOW",
		priority: "low",
		group: "power",
	},
	{
		tag: "JT-101",
		message: "Power demand deviation",
		priority: "low",
		group: "power",
	},
	{
		tag: "HX-201",
		message: "Cooling tower fan overload",
		priority: "medium",
		group: "auxiliary",
	},
	{
		tag: "LT-206",
		message: "Make-up water tank level LOW",
		priority: "low",
		group: "auxiliary",
	},
];

export const ALARM_FLOOD: Alarm[] = Array.from({ length: 47 }, (_, i) => {
	const template = templates[(i * 7) % templates.length];
	const seconds = 12 + Math.floor(i * 1.3);
	return {
		...template,
		time: `09:47:${String(seconds % 60).padStart(2, "0")}`,
	};
});

export const GROUP_LABEL: Record<Alarm["group"], string> = {
	cooling: "Coil cooling loop",
	furnace: "Furnace protection",
	power: "Power and inverter",
	auxiliary: "Auxiliaries",
};

export type Lang = "en" | "bn";

export const ROOT_CAUSE: Record<
	Lang,
	{
		title: string;
		summary: string;
		evidenceTitle: string;
		evidence: string[];
		stepsTitle: string;
		steps: string[];
		note: string;
		confidence: string;
	}
> = {
	en: {
		title: "Root cause: cooling water pump P-201 bearing wear",
		summary:
			"Pump P-201 is losing flow. Less cooling water reaches the coil, so the coil heats up and the furnace protection trips. Almost every one of the 47 alarms follows from this single fault.",
		evidenceTitle: "Why Faultline thinks so",
		evidence: [
			"Pump vibration started rising about 2 hours before the first alarm.",
			"Cooling flow fell while pump current stayed the same, a typical bearing wear pattern.",
			"Coil temperature alarms appeared only after the flow drop, never before it.",
		],
		stepsTitle: "What to do now",
		steps: [
			"Reduce furnace power step by step to 70%. Do not stop mid-heat if it is safe to finish.",
			"Start standby pump P-202 and confirm flow is back above 38 m³/h.",
			"Isolate P-201. Check bearing temperature and noise by hand.",
			"Check that the cooling water strainer is clean.",
		],
		note: "AI suggestion. A qualified technician must verify before acting.",
		confidence: "Confidence 87%",
	},
	bn: {
		title: "মূল কারণ: কুলিং ওয়াটার পাম্প P-201 এর বিয়ারিং ক্ষয়",
		summary:
			"পাম্প P-201 ঠিকমতো পানি পাঠাতে পারছে না। কয়েলে কম ঠান্ডা পানি যাচ্ছে, তাই কয়েল গরম হয়ে ফার্নেসের প্রোটেকশন ট্রিপ করছে। ৪৭টি অ্যালার্মের প্রায় সবগুলোই এই একটি সমস্যা থেকে এসেছে।",
		evidenceTitle: "কেন এই সিদ্ধান্ত",
		evidence: [
			"প্রথম অ্যালার্মের প্রায় ২ ঘণ্টা আগে থেকেই পাম্পের কম্পন বাড়ছিল।",
			"পাম্পের কারেন্ট একই থাকলেও পানির প্রবাহ কমেছে, যা বিয়ারিং ক্ষয়ের সাধারণ লক্ষণ।",
			"পানির প্রবাহ কমার পরেই কয়েলের তাপমাত্রার অ্যালার্ম এসেছে, আগে নয়।",
		],
		stepsTitle: "এখন কী করবেন",
		steps: [
			"ফার্নেসের পাওয়ার ধাপে ধাপে ৭০% এ নামান। নিরাপদ হলে হিট শেষ করুন।",
			"স্ট্যান্ডবাই পাম্প P-202 চালু করুন এবং প্রবাহ ৩৮ m³/h এর উপরে ফিরেছে কিনা দেখুন।",
			"P-201 আলাদা করুন। বিয়ারিংয়ের তাপমাত্রা ও শব্দ হাতে পরীক্ষা করুন।",
			"কুলিং পানির স্ট্রেইনার পরিষ্কার আছে কিনা দেখুন।",
		],
		note: "এটি AI এর পরামর্শ। কাজ করার আগে একজন দক্ষ টেকনিশিয়ান যাচাই করবেন।",
		confidence: "নিশ্চয়তা ৮৭%",
	},
};
