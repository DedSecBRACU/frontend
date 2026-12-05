"use client";

import {
	AlertTriangle,
	BrainCircuit,
	CheckCircle2,
	FastForward,
	Pause,
	Play,
	RotateCcw,
	Siren,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { PageIntro } from "@/components/page-intro";
import { PlantDiagram } from "@/components/plant/plant-diagram";
import { Sparkline } from "@/components/sparkline";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import { useDemoClock } from "@/hooks/use-demo-clock";
import {
	AI_WARNING_SECOND,
	CYCLE_SECONDS,
	formatValue,
	history,
	LEGACY_TRIP_SECOND,
	legacyTrips,
	PLANT_MINUTES_PER_SECOND,
	plantLeadMinutes,
	RISK_LABEL,
	type RiskLevel,
	riskAt,
	riskHistory,
	riskLevel,
	sampleAt,
	TAGS,
	type TagKey,
} from "@/lib/demo-data";
import { cn } from "@/lib/utils";

const levelText: Record<RiskLevel, string> = {
	normal: "text-emerald-500",
	degrading: "text-amber-500",
	fault: "text-red-500",
};

const levelBar: Record<RiskLevel, string> = {
	normal: "bg-emerald-500",
	degrading: "bg-amber-500",
	fault: "bg-red-500",
};

const levelStroke: Record<RiskLevel, string> = {
	normal: "stroke-emerald-500",
	degrading: "stroke-amber-500",
	fault: "stroke-red-500",
};

const driverKeys: TagKey[] = [
	"waterFlow",
	"pumpVibration",
	"waterTemp",
	"powerFactor",
];

function plantClock(t: number) {
	const minutes = 6 * 60 + Math.round(t * PLANT_MINUTES_PER_SECOND);
	const h = Math.floor(minutes / 60) % 24;
	const m = minutes % 60;
	return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
}

export function PlantView() {
	const { t, running, toggle, reset, jumpTo } = useDemoClock();
	const [aiView, setAiView] = useState(true);

	const sample = sampleAt(t);
	const baseline = sampleAt(0);
	const risk = riskAt(t);
	const level = riskLevel(risk);
	const trips = legacyTrips(sample);
	const legacyTripped = trips.length > 0;

	const deviations = driverKeys.map((key) => {
		const tag = TAGS.find((item) => item.key === key);
		const span = tag ? tag.max - tag.min : 1;
		return { key, tag, dev: Math.abs(sample[key] - baseline[key]) / span };
	});
	const totalDev = deviations.reduce((sum, item) => sum + item.dev, 0) || 1;
	const drivers = deviations
		.map((item) => ({
			...item,
			share: Math.round((item.dev / totalDev) * 100),
		}))
		.sort((a, b) => b.share - a.share);

	return (
		<main className="mx-auto flex w-full max-w-6xl flex-col gap-layout px-layout-sm py-10 sm:px-layout">
			<PageIntro
				eyebrow="Live plant · Melt shop line 2"
				title="Induction furnace IF-2"
			>
				The same live tags, two ways. The legacy SCADA view only alarms when one
				tag crosses a fixed limit. The AI view watches all tags together and
				warns while there is still time to act. Demo time is compressed: 1
				second here is {PLANT_MINUTES_PER_SECOND} minutes of plant time.
			</PageIntro>

			<div className="flex flex-col gap-element rounded-xl border p-element sm:flex-row sm:items-center sm:justify-between">
				<div className="flex rounded-lg bg-muted p-1" role="tablist">
					<button
						type="button"
						role="tab"
						aria-selected={!aiView}
						onClick={() => setAiView(false)}
						className={cn(
							"flex flex-1 items-center justify-center gap-element rounded-md px-3 py-1.5 text-md whitespace-nowrap",
							!aiView ? "bg-background shadow-xs" : "text-muted-foreground",
						)}
					>
						<Siren className="size-4" />
						Legacy SCADA
					</button>
					<button
						type="button"
						role="tab"
						aria-selected={aiView}
						onClick={() => setAiView(true)}
						className={cn(
							"flex flex-1 items-center justify-center gap-element rounded-md px-3 py-1.5 text-md whitespace-nowrap",
							aiView ? "bg-background shadow-xs" : "text-muted-foreground",
						)}
					>
						<BrainCircuit className="size-4" />
						Faultline AI
					</button>
				</div>
				<div className="flex flex-wrap items-center gap-element">
					<span className="font-mono text-md text-muted-foreground">
						Plant time {plantClock(t)}
					</span>
					<Button variant="outline" size="sm" onClick={toggle}>
						{running ? <Pause /> : <Play />}
						{running ? "Pause" : "Play"}
					</Button>
					<Button variant="outline" size="sm" onClick={reset}>
						<RotateCcw />
						Restart
					</Button>
					<Button
						variant="outline"
						size="sm"
						onClick={() => jumpTo(Math.max(0, AI_WARNING_SECOND - 4))}
					>
						<FastForward />
						Skip to drift
					</Button>
				</div>
			</div>

			<div className="grid gap-layout-sm lg:grid-cols-[1.6fr_1fr]">
				<Card>
					<CardHeader>
						<CardTitle className="text-lg">Process mimic</CardTitle>
						<CardDescription className="text-md">
							Coil power and the closed cooling water loop that protects the
							coil.
						</CardDescription>
					</CardHeader>
					<CardContent>
						<PlantDiagram
							sample={sample}
							level={level}
							aiView={aiView}
							legacyTripped={legacyTripped}
						/>
					</CardContent>
				</Card>

				{aiView ? (
					<Card>
						<CardHeader>
							<CardTitle className="flex items-center gap-element text-lg">
								<BrainCircuit className="size-5 text-primary" />
								Failure risk, next 2 hours
							</CardTitle>
						</CardHeader>
						<CardContent className="gap-layout-sm">
							<div className="flex items-end justify-between gap-element">
								<span
									className={cn(
										"text-5xl font-semibold tabular-nums",
										levelText[level],
									)}
								>
									{risk}%
								</span>
								<Badge
									variant="outline"
									className={cn("text-md", levelText[level])}
								>
									{RISK_LABEL[level]}
								</Badge>
							</div>
							<div className="h-2 overflow-hidden rounded-full bg-muted">
								<div
									className={cn("h-full transition-all", levelBar[level])}
									style={{ width: `${risk}%` }}
								/>
							</div>
							<Sparkline
								values={riskHistory(t)}
								min={0}
								max={100}
								threshold={35}
								strokeClassName={levelStroke[level]}
								label="Risk score over the last 30 seconds"
							/>
							{level === "normal" ? (
								<p className="flex items-center gap-element text-md text-muted-foreground">
									<CheckCircle2 className="size-4 text-emerald-500" />
									All machines behave like their learned normal.
								</p>
							) : (
								<div className="flex flex-col gap-element rounded-lg border border-amber-500/40 bg-amber-500/10 p-element-sm px-3 py-2">
									<p className="flex items-center gap-element font-medium">
										<AlertTriangle className="size-4 text-amber-500" />
										Likely: cooling pump P-201 bearing wear
									</p>
									<p className="text-md text-muted-foreground">
										Flow falling while vibration rises. Coil overheating
										expected if no action.
									</p>
									<Link
										href="/alarms"
										className="text-md font-medium text-primary underline-offset-4 hover:underline"
									>
										See fix steps in Bangla →
									</Link>
								</div>
							)}
							<div className="flex flex-col gap-element">
								<p className="text-md font-medium">What is driving the risk</p>
								{drivers.map((item) => (
									<div key={item.key} className="flex flex-col gap-1">
										<div className="flex justify-between text-md">
											<span className="text-muted-foreground">
												{item.tag?.id} {item.tag?.label}
											</span>
											<span className="tabular-nums">{item.share}%</span>
										</div>
										<div className="h-1.5 overflow-hidden rounded-full bg-muted">
											<div
												className="h-full bg-primary"
												style={{ width: `${item.share}%` }}
											/>
										</div>
									</div>
								))}
							</div>
						</CardContent>
					</Card>
				) : (
					<Card>
						<CardHeader>
							<CardTitle className="flex items-center gap-element text-lg">
								<Siren className="size-5" />
								Alarm panel
							</CardTitle>
							<CardDescription className="text-md">
								Fixed high and low limits per tag, like most SCADA screens
								today.
							</CardDescription>
						</CardHeader>
						<CardContent>
							{legacyTripped ? (
								<div className="flex flex-col gap-element">
									{trips.map((tag) => (
										<div
											key={tag.key}
											className="flex items-center justify-between rounded-lg border border-red-500/50 bg-red-500/10 px-3 py-2 text-md"
										>
											<span className="font-medium text-red-500">
												{tag.id} LIMIT
											</span>
											<span>
												{formatValue(tag, sample[tag.key])} {tag.unit}
											</span>
										</div>
									))}
									<p className="text-md text-muted-foreground">
										The alarm trips only now, when the coil is already
										overheating. The furnace has to stop mid-heat.
									</p>
								</div>
							) : (
								<div className="flex flex-col items-center gap-element rounded-lg border border-dashed px-3 py-8 text-center">
									<CheckCircle2 className="size-8 text-emerald-500" />
									<p className="text-lg font-medium">All tags normal</p>
									<p className="text-md text-muted-foreground">
										Every value is inside its fixed limit.
									</p>
								</div>
							)}
						</CardContent>
					</Card>
				)}
			</div>

			<div className="grid gap-layout-sm sm:grid-cols-2 lg:grid-cols-3">
				{TAGS.map((tag) => {
					const value = sample[tag.key];
					const tripped = trips.some((item) => item.key === tag.key);
					const limit = tag.legacyHigh ?? tag.legacyLow;
					return (
						<Card key={tag.key} size="sm">
							<CardHeader>
								<CardDescription className="font-mono text-md">
									{tag.id}
								</CardDescription>
								<CardTitle className="text-md">{tag.label}</CardTitle>
							</CardHeader>
							<CardContent>
								<p
									className={cn(
										"text-2xl font-semibold tabular-nums",
										tripped && "text-red-500",
									)}
								>
									{formatValue(tag, value)}
									<span className="ml-1 text-md font-normal text-muted-foreground">
										{tag.unit}
									</span>
								</p>
								<Sparkline
									values={history(t, tag.key)}
									min={tag.min}
									max={tag.max}
									threshold={limit}
									label={`${tag.label} trend`}
								/>
								<p className="text-md text-muted-foreground">
									Legacy limit: {tag.legacyHigh !== undefined ? ">" : "<"}{" "}
									{limit} {tag.unit}
								</p>
							</CardContent>
						</Card>
					);
				})}
			</div>

			<Card>
				<CardHeader>
					<CardTitle className="text-lg">
						Early warning in this scenario
					</CardTitle>
					<CardDescription className="text-md">
						Faultline warns about {plantLeadMinutes()} minutes of plant time
						before the first fixed-limit alarm.
					</CardDescription>
				</CardHeader>
				<CardContent>
					<div className="relative h-10 rounded-lg bg-muted">
						<div
							className="absolute inset-y-0 left-0 rounded-lg bg-primary/25"
							style={{ width: `${(t / CYCLE_SECONDS) * 100}%` }}
						/>
						<div
							className="absolute inset-y-0 w-0.5 bg-amber-500"
							style={{ left: `${(AI_WARNING_SECOND / CYCLE_SECONDS) * 100}%` }}
						/>
						<div
							className="absolute inset-y-0 w-0.5 bg-red-500"
							style={{
								left: `${(LEGACY_TRIP_SECOND / CYCLE_SECONDS) * 100}%`,
							}}
						/>
					</div>
					<div className="flex flex-wrap gap-layout-sm text-md text-muted-foreground">
						<span className="flex items-center gap-element">
							<span className="size-2.5 rounded-full bg-amber-500" />
							Faultline warning at {plantClock(AI_WARNING_SECOND)}
						</span>
						<span className="flex items-center gap-element">
							<span className="size-2.5 rounded-full bg-red-500" />
							Legacy alarm at {plantClock(LEGACY_TRIP_SECOND)}
						</span>
					</div>
				</CardContent>
			</Card>
		</main>
	);
}
