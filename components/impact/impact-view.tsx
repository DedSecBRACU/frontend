"use client";

import { Card, Chip, Label, Meter, Slider } from "@heroui/react";
import {
	Factory,
	Leaf,
	SlidersHorizontal,
	TrendingUp,
	Wallet,
	Zap,
} from "lucide-react";
import { useState } from "react";
import { Panel, RollingNumber, StatTile } from "@/components/hmi";
import { PageIntro } from "@/components/page-intro";
import { SavingsScene } from "@/components/scenes";
import { formatBdt } from "@/lib/demo-data";

type AssumptionProps = {
	label: string;
	value: number;
	min: number;
	max: number;
	step: number;
	display: string;
	onChange: (value: number) => void;
};

function Assumption({
	label,
	value,
	min,
	max,
	step,
	display,
	onChange,
}: AssumptionProps) {
	return (
		<Slider
			value={value}
			minValue={min}
			maxValue={max}
			step={step}
			onChange={(next) => onChange(Array.isArray(next) ? next[0] : next)}
			className="w-full"
		>
			<Label className="text-md">{label}</Label>
			<Slider.Output className="font-mono text-md font-semibold tabular-nums">
				{display}
			</Slider.Output>
			<Slider.Track>
				<Slider.Fill />
				<Slider.Thumb />
			</Slider.Track>
		</Slider>
	);
}

const sdgs = [
	{
		icon: Factory,
		target: "SDG Target 9.4",
		title: "Retrofit Industry to Be More Efficient",
		body: "FaultLine upgrades machines factories already own, with no PLC replacement.",
		indicators: [
			"Unplanned downtime hours per line per month",
			"Number of lines retrofitted with FaultLine",
		],
	},
	{
		icon: Zap,
		target: "SDG Target 7.3",
		title: "Improve Energy Efficiency",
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
	const downtimeShare = totalSaved > 0 ? (downtimeSaved / totalSaved) * 100 : 0;

	return (
		<main className="mx-auto flex w-full max-w-7xl flex-col gap-layout-sm px-layout-sm py-layout sm:px-layout">
			<PageIntro
				context="Impact and ROI Calculator"
				title="What a Plant Gains, in Taka and in kWh"
				scene={<SavingsScene />}
			>
				Move the sliders to match a plant. The defaults are illustrative
				assumptions, not measured results. We will measure the real values in
				pilot plants.
			</PageIntro>

			<div className="grid grid-cols-2 gap-layout-sm lg:grid-cols-4">
				<StatTile
					label="Yearly Savings"
					value={<RollingNumber value={totalSaved} format={formatBdt} />}
					tone="ok"
				/>
				<StatTile
					label="FaultLine Cost, Year 1"
					value={<RollingNumber value={yearlyCost} format={formatBdt} />}
				/>
				<StatTile
					label="Return"
					value={
						<RollingNumber value={roi} format={(v) => `${v.toFixed(1)}×`} />
					}
					tone={roi >= 1 ? "ok" : "bad"}
					framed
				/>
				<StatTile
					label="Payback"
					value={
						<RollingNumber
							value={paybackMonths}
							format={(v) => `${v.toFixed(1)} mo`}
						/>
					}
					tone="info"
				/>
			</div>

			<div className="grid gap-layout-sm lg:grid-cols-[1fr_1fr]">
				<Panel
					title="Plant Assumptions"
					icon={<SlidersHorizontal />}
					action={
						<Chip size="sm" variant="soft">
							Editable
						</Chip>
					}
					bodyClassName="gap-layout"
				>
					<Assumption
						label="Production Lines Monitored"
						value={lines}
						min={1}
						max={6}
						step={1}
						display={String(lines)}
						onChange={setLines}
					/>
					<Assumption
						label="Unplanned Breakdowns per Line per Year"
						value={failures}
						min={1}
						max={12}
						step={1}
						display={String(failures)}
						onChange={setFailures}
					/>
					<Assumption
						label="Cost of One Breakdown"
						value={failureCost}
						min={50000}
						max={1000000}
						step={25000}
						display={formatBdt(failureCost)}
						onChange={setFailureCost}
					/>
					<Assumption
						label="Breakdowns Prevented by Early Warning"
						value={prevented}
						min={10}
						max={80}
						step={5}
						display={`${prevented}%`}
						onChange={setPrevented}
					/>
					<Assumption
						label="Energy Use per Line per Month"
						value={monthlyKwh}
						min={50000}
						max={1500000}
						step={50000}
						display={`${(monthlyKwh / 1000).toLocaleString("en-IN")} MWh`}
						onChange={setMonthlyKwh}
					/>
					<Assumption
						label="Energy Saved"
						value={savingPct}
						min={0}
						max={10}
						step={0.5}
						display={`${savingPct}%`}
						onChange={setSavingPct}
					/>
					<Assumption
						label="Industrial Tariff per kWh"
						value={tariff}
						min={8}
						max={16}
						step={0.5}
						display={`৳${tariff}`}
						onChange={setTariff}
					/>
					<p className="text-sm text-muted">
						BERC June 2026 industrial tariff: about ৳11.56 off-peak, ৳16.06
						peak.
					</p>
				</Panel>

				<div className="flex flex-col gap-layout-sm">
					<Panel
						title="Yearly Result"
						icon={<TrendingUp />}
						action={
							<Chip size="sm" color="warning" variant="soft">
								Illustrative
							</Chip>
						}
					>
						<div>
							<div className="flex flex-col gap-1">
								<p className="text-md text-muted">Total Savings per Year</p>
								<p className="font-mono text-4xl font-semibold tabular-nums text-success">
									<RollingNumber value={totalSaved} format={formatBdt} />
								</p>
								<p className="text-md text-muted">
									{roi.toFixed(1)}× return on {formatBdt(yearlyCost)} in year 1
								</p>
							</div>
						</div>
						<Meter
							value={downtimeShare}
							color="success"
							aria-label="Share of savings from downtime avoided"
						>
							<Label className="text-sm text-muted">
								Downtime {formatBdt(downtimeSaved)} · Energy{" "}
								{formatBdt(energySaved)}
							</Label>
							<Meter.Output className="font-mono text-sm" />
							<Meter.Track>
								<Meter.Fill />
							</Meter.Track>
						</Meter>
						<p className="text-sm text-muted">
							Cost = {formatBdt(subscription)} per month subscription +{" "}
							{formatBdt(onboarding)} onboarding ({lines} line
							{lines > 1 ? "s" : ""} × ৳32,500 average).
						</p>
					</Panel>

					<div className="grid gap-layout-sm sm:grid-cols-2">
						<Card className="gap-element px-5 py-4">
							<Card.Header className="flex-row items-center gap-element">
								<span className="flex size-9 items-center justify-center rounded-xl bg-success-soft text-success">
									<Wallet className="size-5" />
								</span>
								<Card.Title>Downtime Avoided</Card.Title>
							</Card.Header>
							<Card.Content className="gap-0">
								<p className="font-mono text-3xl font-semibold tabular-nums">
									{Math.round(lines * failures * (prevented / 100) * 10) / 10}
								</p>
								<p className="text-md text-muted">breakdowns per year</p>
							</Card.Content>
						</Card>
						<Card className="gap-element px-5 py-4">
							<Card.Header className="flex-row items-center gap-element">
								<span className="flex size-9 items-center justify-center rounded-xl bg-accent/10 text-accent">
									<Leaf className="size-5" />
								</span>
								<Card.Title>Energy Saved</Card.Title>
							</Card.Header>
							<Card.Content className="gap-0">
								<p className="font-mono text-3xl font-semibold tabular-nums">
									{Math.round(kwhSaved / 1000).toLocaleString("en-IN")} MWh
								</p>
								<p className="text-md text-muted">
									per year. CO₂ avoided = MWh × grid emission factor.
								</p>
							</Card.Content>
						</Card>
					</div>
				</div>
			</div>

			<div className="grid gap-layout-sm md:grid-cols-2">
				{sdgs.map((sdg) => (
					<Panel
						key={sdg.target}
						title={
							<span className="flex items-center gap-element">
								<sdg.icon className="size-4 text-accent" />
								{sdg.target}
							</span>
						}
					>
						<p className="text-lg font-semibold">{sdg.title}</p>
						<p className="text-md leading-7 text-muted">{sdg.body}</p>
						<p className="text-md font-semibold">What We Measure</p>
						<ul className="flex flex-wrap gap-element">
							{sdg.indicators.map((indicator) => (
								<li key={indicator}>
									<Chip variant="soft" color="accent">
										{indicator}
									</Chip>
								</li>
							))}
						</ul>
					</Panel>
				))}
			</div>
		</main>
	);
}
