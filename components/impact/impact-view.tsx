"use client";

import { Factory, Leaf, Timer, Zap } from "lucide-react";
import { useState } from "react";
import { PageIntro } from "@/components/page-intro";
import { Badge } from "@/components/ui/badge";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import { formatBdt } from "@/lib/demo-data";

type SliderProps = {
	label: string;
	value: number;
	min: number;
	max: number;
	step: number;
	display: string;
	onChange: (value: number) => void;
};

function Slider({
	label,
	value,
	min,
	max,
	step,
	display,
	onChange,
}: SliderProps) {
	return (
		<label className="flex flex-col gap-element">
			<span className="flex justify-between gap-element text-md">
				<span>{label}</span>
				<span className="font-medium tabular-nums">{display}</span>
			</span>
			<input
				type="range"
				min={min}
				max={max}
				step={step}
				value={value}
				onChange={(event) => onChange(Number(event.target.value))}
				className="w-full accent-primary"
			/>
		</label>
	);
}

const sdgs = [
	{
		icon: Factory,
		target: "SDG Target 9.4",
		title: "Retrofit industry to be more efficient",
		body: "Faultline upgrades machines factories already own, with no PLC replacement.",
		indicators: [
			"Unplanned downtime hours per line per month",
			"Number of lines retrofitted with Faultline",
		],
	},
	{
		icon: Zap,
		target: "SDG Target 7.3",
		title: "Improve energy efficiency",
		body: "Energy waste per heat and per machine becomes visible and actionable.",
		indicators: [
			"kWh per tonne melted, before and after",
			"Peak-hour demand (kW) per line",
		],
	},
];

export function ImpactView() {
	const [lines, setLines] = useState(2);
	const [failures, setFailures] = useState(4);
	const [failureCost, setFailureCost] = useState(300000);
	const [prevented, setPrevented] = useState(50);
	const [monthlyKwh, setMonthlyKwh] = useState(400000);
	const [savingPct, setSavingPct] = useState(1.5);
	const [tariff, setTariff] = useState(11.5);

	const subscription = lines <= 1 ? 15000 : lines <= 3 ? 25000 : 35000;
	const onboarding = lines * 32500;
	const yearlyCost = subscription * 12 + onboarding;
	const downtimeSaved = lines * failures * failureCost * (prevented / 100);
	const kwhSaved = lines * monthlyKwh * 12 * (savingPct / 100);
	const energySaved = kwhSaved * tariff;
	const totalSaved = downtimeSaved + energySaved;
	const roi = totalSaved / yearlyCost;
	const paybackMonths = totalSaved > 0 ? (yearlyCost / totalSaved) * 12 : 0;

	return (
		<main className="mx-auto flex w-full max-w-6xl flex-col gap-layout px-layout-sm py-10 sm:px-layout">
			<PageIntro
				eyebrow="Impact & ROI"
				title="What a plant gains, in taka and in kWh"
			>
				Move the sliders to match a plant. The defaults are illustrative
				assumptions for the prototype, not measured results. We will measure the
				real values in pilot plants.
			</PageIntro>

			<div className="grid gap-layout-sm lg:grid-cols-[1fr_1fr]">
				<Card>
					<CardHeader>
						<CardTitle className="text-lg">Plant assumptions</CardTitle>
						<CardDescription className="text-md">
							Edit these for any customer during a sales call.
						</CardDescription>
					</CardHeader>
					<CardContent className="gap-layout-sm">
						<Slider
							label="Production lines monitored"
							value={lines}
							min={1}
							max={6}
							step={1}
							display={String(lines)}
							onChange={setLines}
						/>
						<Slider
							label="Unplanned breakdowns per line per year"
							value={failures}
							min={1}
							max={12}
							step={1}
							display={String(failures)}
							onChange={setFailures}
						/>
						<Slider
							label="Cost of one breakdown (repair + lost output)"
							value={failureCost}
							min={50000}
							max={1000000}
							step={25000}
							display={formatBdt(failureCost)}
							onChange={setFailureCost}
						/>
						<Slider
							label="Breakdowns prevented by early warning"
							value={prevented}
							min={10}
							max={80}
							step={5}
							display={`${prevented}%`}
							onChange={setPrevented}
						/>
						<Slider
							label="Energy use per line per month"
							value={monthlyKwh}
							min={50000}
							max={1500000}
							step={50000}
							display={`${(monthlyKwh / 1000).toLocaleString("en-IN")} MWh`}
							onChange={setMonthlyKwh}
						/>
						<Slider
							label="Energy saved"
							value={savingPct}
							min={0}
							max={10}
							step={0.5}
							display={`${savingPct}%`}
							onChange={setSavingPct}
						/>
						<Slider
							label="Industrial tariff per kWh (BERC June 2026 off-peak ≈ ৳11.56)"
							value={tariff}
							min={8}
							max={16}
							step={0.5}
							display={`৳${tariff}`}
							onChange={setTariff}
						/>
					</CardContent>
				</Card>

				<div className="flex flex-col gap-layout-sm">
					<Card>
						<CardHeader>
							<CardTitle className="text-lg">Yearly result</CardTitle>
							<Badge variant="outline" className="w-fit">
								Illustrative
							</Badge>
						</CardHeader>
						<CardContent className="gap-layout-sm">
							<div className="grid grid-cols-2 gap-layout-sm">
								<div>
									<p className="text-md text-muted-foreground">Savings</p>
									<p className="text-2xl font-semibold tabular-nums text-emerald-500">
										{formatBdt(totalSaved)}
									</p>
								</div>
								<div>
									<p className="text-md text-muted-foreground">
										Faultline cost (year 1)
									</p>
									<p className="text-2xl font-semibold tabular-nums">
										{formatBdt(yearlyCost)}
									</p>
								</div>
								<div>
									<p className="text-md text-muted-foreground">Return</p>
									<p className="text-2xl font-semibold tabular-nums">
										{roi.toFixed(1)}×
									</p>
								</div>
								<div>
									<p className="text-md text-muted-foreground">Payback</p>
									<p className="text-2xl font-semibold tabular-nums">
										{paybackMonths.toFixed(1)} months
									</p>
								</div>
							</div>
							<div className="flex flex-col gap-1 text-md text-muted-foreground">
								<p>
									Downtime avoided: {formatBdt(downtimeSaved)} · Energy saved:{" "}
									{formatBdt(energySaved)}
								</p>
								<p>
									Cost = {formatBdt(subscription)} per month subscription +{" "}
									{formatBdt(onboarding)} onboarding ({lines} line
									{lines > 1 ? "s" : ""} × ৳32,500 average).
								</p>
							</div>
						</CardContent>
					</Card>

					<div className="grid gap-layout-sm sm:grid-cols-2">
						<Card size="sm">
							<CardHeader>
								<Timer className="size-5 text-primary" />
								<CardTitle className="text-md">Downtime avoided</CardTitle>
							</CardHeader>
							<CardContent>
								<p className="text-2xl font-semibold tabular-nums">
									{Math.round(lines * failures * (prevented / 100) * 10) / 10}
								</p>
								<p className="text-md text-muted-foreground">
									breakdowns per year
								</p>
							</CardContent>
						</Card>
						<Card size="sm">
							<CardHeader>
								<Leaf className="size-5 text-primary" />
								<CardTitle className="text-md">Energy saved</CardTitle>
							</CardHeader>
							<CardContent>
								<p className="text-2xl font-semibold tabular-nums">
									{Math.round(kwhSaved / 1000).toLocaleString("en-IN")} MWh
								</p>
								<p className="text-md text-muted-foreground">
									per year. CO₂ avoided = MWh × grid emission factor.
								</p>
							</CardContent>
						</Card>
					</div>
				</div>
			</div>

			<div className="grid gap-layout-sm md:grid-cols-2">
				{sdgs.map((sdg) => (
					<Card key={sdg.target}>
						<CardHeader>
							<sdg.icon className="size-6 text-primary" />
							<CardDescription className="text-md font-medium text-primary">
								{sdg.target}
							</CardDescription>
							<CardTitle className="text-lg">{sdg.title}</CardTitle>
						</CardHeader>
						<CardContent>
							<p className="text-md leading-7 text-muted-foreground">
								{sdg.body}
							</p>
							<p className="text-md font-medium">What we measure</p>
							<ul className="flex flex-col gap-1 text-md text-muted-foreground">
								{sdg.indicators.map((indicator) => (
									<li key={indicator}>· {indicator}</li>
								))}
							</ul>
						</CardContent>
					</Card>
				))}
			</div>
		</main>
	);
}
