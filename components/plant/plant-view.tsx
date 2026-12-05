"use client";

import {
	Alert,
	Button,
	Card,
	Chip,
	Label,
	Meter,
	ToggleButton,
	ToggleButtonGroup,
} from "@heroui/react";
import {
	Activity,
	BellRing,
	FastForward,
	Gauge,
	Pause,
	Play,
	RotateCcw,
	ScrollText,
	Siren,
	Timer,
	Waypoints,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import {
	Panel,
	StatTile,
	type Tone,
	ToneDot,
	toneColor,
} from "@/components/hmi";
import { PageIntro } from "@/components/page-intro";
import { PlantDiagram } from "@/components/plant/plant-diagram";
import { CoolingLoopScene } from "@/components/scenes";
import { Sparkline } from "@/components/sparkline";
import { useDemoClock } from "@/hooks/use-demo-clock";
import {
	AI_WARNING_SECOND,
	CYCLE_SECONDS,
	firstSecond,
	formatValue,
	history,
	PLANT_MINUTES_PER_SECOND,
	plantLeadMinutes,
	RISK_LABEL,
	type RiskLevel,
	riskAt,
	riskHistory,
	riskLevel,
	SCADA_TRIP_SECOND,
	sampleAt,
	scadaTrips,
	TAGS,
	type TagKey,
} from "@/lib/demo-data";
import { cn } from "@/lib/utils";

const levelTone: Record<RiskLevel, Tone> = {
	normal: "ok",
	degrading: "warn",
	fault: "bad",
};

const levelText: Record<RiskLevel, string> = {
	normal: "text-foreground",
	degrading: "text-warning-ink",
	fault: "text-danger",
};

const levelStroke: Record<RiskLevel, string> = {
	normal: "stroke-success",
	degrading: "stroke-warning",
	fault: "stroke-danger",
};

const driverKeys: TagKey[] = [
	"waterFlow",
	"pumpVibration",
	"waterTemp",
	"powerFactor",
];

const FAULT_SECOND = firstSecond((t) => riskAt(t) >= 70);

type LogEvent = {
	at: number;
	text: string;
	tone: Tone;
	source: "ai" | "scada" | "plant";
};

const EVENTS: LogEvent[] = [
	{ at: 0, text: "Heat 214 started on IF-2", tone: "plain", source: "plant" },
	{ at: 6, text: "All tags inside learned normal", tone: "ok", source: "ai" },
	{
		at: AI_WARNING_SECOND,
		text: "Drift: P-201 vibration up, FT-201 flow down",
		tone: "warn",
		source: "ai",
	},
	{
		at: AI_WARNING_SECOND + 1,
		text: "SMS sent to shift engineer",
		tone: "info",
		source: "ai",
	},
	{
		at: FAULT_SECOND,
		text: "Fault likely: P-201 bearing wear",
		tone: "bad",
		source: "ai",
	},
	{
		at: SCADA_TRIP_SECOND,
		text: "ALARM FT-201 cooling water flow LOW",
		tone: "bad",
		source: "scada",
	},
	{
		at: SCADA_TRIP_SECOND + 1,
		text: "Alarm flood: 47 alarms in 60 s",
		tone: "bad",
		source: "scada",
	},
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
	const trips = scadaTrips(sample);
	const scadaTripped = trips.length > 0;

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

	const events = EVENTS.filter(
		(event) => event.at <= t && (aiView ? true : event.source !== "ai"),
	).reverse();

	const suspect = level === "normal" ? "None" : "P-201";
	const confidence =
		level === "normal" ? "-" : `${Math.min(97, 60 + risk / 3).toFixed(0)}%`;

	return (
		<main className="mx-auto flex w-full max-w-7xl flex-col gap-layout-sm px-layout-sm py-layout sm:px-layout">
			<PageIntro
				context="MELT-SHOP-02 · Line 2 · Induction Furnace IF-2"
				title="Live Plant"
				scene={<CoolingLoopScene />}
			>
				The same tags, two ways. A standard SCADA alarm fires only when one tag
				crosses a fixed limit. FaultLine watches all tags together and warns
				while there is still time to act. 1 second here is{" "}
				{PLANT_MINUTES_PER_SECOND} minutes of plant time.
			</PageIntro>

			<div className="grid grid-cols-2 gap-layout-sm lg:grid-cols-4">
				<StatTile
					label="Furnace State"
					value={scadaTripped ? "TRIPPED" : "RUN"}
					tone={scadaTripped ? "bad" : "ok"}
					dot
				/>
				<StatTile
					label="Plant Time"
					value={plantClock(t)}
					note={`Heat 214 · ${formatValue(TAGS[4], sample.power)} kW`}
				/>
				<StatTile
					label={aiView ? "FaultLine Condition" : "SCADA Alarm Panel"}
					value={
						aiView
							? RISK_LABEL[level]
							: scadaTripped
								? `${trips.length} ALARM`
								: "NORMAL"
					}
					tone={aiView ? levelTone[level] : scadaTripped ? "bad" : "ok"}
					dot
					framed
				/>
				<StatTile
					label={aiView ? "Top Suspect" : "Early Warning"}
					value={aiView ? suspect : "None"}
					note={aiView ? `Confidence ${confidence}` : "Fixed limits only"}
					tone={aiView && level !== "normal" ? levelTone[level] : "plain"}
					framed={aiView && level !== "normal"}
				/>
			</div>

			<div className="grid gap-layout-sm lg:grid-cols-[1.65fr_1fr]">
				<Panel
					title="Process Mimic · Coil Power and Cooling Loop"
					icon={<Waypoints />}
					action={
						<ToggleButtonGroup
							size="sm"
							selectionMode="single"
							disallowEmptySelection
							selectedKeys={new Set([aiView ? "ai" : "scada"])}
							onSelectionChange={(keys) => setAiView(keys.has("ai"))}
							aria-label="Choose view"
						>
							<ToggleButton id="scada">
								<Siren className="size-4" />
								SCADA Only
							</ToggleButton>
							<ToggleButton id="ai">
								<ToggleButtonGroup.Separator />
								<Activity className="size-4" />
								With FaultLine
							</ToggleButton>
						</ToggleButtonGroup>
					}
					bodyClassName="flex-1 justify-center rounded-b-3xl bg-surface-secondary"
				>
					<PlantDiagram
						sample={sample}
						level={level}
						aiView={aiView}
						scadaTripped={scadaTripped}
					/>
				</Panel>
				<div key={aiView ? "ai" : "scada"} className="flex">
					{aiView ? (
						<Panel
							title="Failure Risk, Next 2 Hours"
							icon={<Gauge />}
							className="w-full"
							action={
								<Chip
									color={toneColor[levelTone[level]]}
									variant="soft"
									size="sm"
								>
									{RISK_LABEL[level]}
								</Chip>
							}
						>
							<Meter
								value={risk}
								color={toneColor[levelTone[level]]}
								aria-label="Failure risk"
							>
								<Label className="text-sm text-muted">Risk Score</Label>
								<Meter.Output
									className={cn(
										"font-mono text-4xl font-semibold tabular-nums",
										levelText[level],
									)}
								/>
								<Meter.Track>
									<Meter.Fill />
								</Meter.Track>
							</Meter>
							<Sparkline
								values={riskHistory(t)}
								min={0}
								max={100}
								threshold={35}
								strokeClassName={levelStroke[level]}
								label="Risk score over the last 30 seconds"
							/>
							{level === "normal" ? (
								<Alert status="success">
									<Alert.Indicator />
									<Alert.Content>
										<Alert.Title>All Machines Normal</Alert.Title>
										<Alert.Description>
											Every tag behaves like its learned normal.
										</Alert.Description>
									</Alert.Content>
								</Alert>
							) : (
								<Alert status="warning">
									<Alert.Indicator />
									<Alert.Content>
										<Alert.Title>
											Likely: Cooling Pump P-201 Bearing Wear
										</Alert.Title>
										<Alert.Description>
											Flow falling while vibration rises. Coil overheating
											expected if no action.
										</Alert.Description>
										<Link
											href="/alarms"
											className="mt-1 text-md font-medium text-accent hover:underline"
										>
											See Fix Steps in Bangla
										</Link>
									</Alert.Content>
								</Alert>
							)}
							<div className="flex flex-col gap-element">
								<p className="text-md font-semibold">
									What Is Driving the Risk
								</p>
								{drivers.map((item) => (
									<Meter
										key={item.key}
										value={item.share}
										size="sm"
										aria-label={`${item.tag?.label} share`}
									>
										<Label className="truncate text-sm text-muted">
											<span className="font-mono">{item.tag?.id}</span>{" "}
											{item.tag?.label}
										</Label>
										<Meter.Output className="font-mono text-sm" />
										<Meter.Track>
											<Meter.Fill />
										</Meter.Track>
									</Meter>
								))}
							</div>
						</Panel>
					) : (
						<Panel
							title="Alarm Panel · Fixed Limits"
							icon={<BellRing />}
							className="w-full"
						>
							{scadaTripped ? (
								<div className="flex flex-col gap-element">
									{trips.map((tag) => (
										<Alert key={tag.key} status="danger">
											<Alert.Indicator />
											<Alert.Content>
												<Alert.Title className="font-mono">
													{tag.id} LIMIT · {formatValue(tag, sample[tag.key])}{" "}
													{tag.unit}
												</Alert.Title>
											</Alert.Content>
										</Alert>
									))}
									<p className="text-md text-muted">
										The alarm trips only now, when the coil is already
										overheating. The furnace has to stop mid-heat.
									</p>
								</div>
							) : (
								<Alert status="success">
									<Alert.Indicator />
									<Alert.Content>
										<Alert.Title>All Tags Normal</Alert.Title>
										<Alert.Description>
											Every value is inside its fixed limit.
										</Alert.Description>
									</Alert.Content>
								</Alert>
							)}
						</Panel>
					)}
				</div>
			</div>

			<div className="grid gap-layout-sm lg:grid-cols-[1.65fr_1fr]">
				<div className="grid gap-layout-sm sm:grid-cols-2 xl:grid-cols-3">
					{TAGS.map((tag) => {
						const value = sample[tag.key];
						const tripped = trips.some((item) => item.key === tag.key);
						const limit = tag.alarmHigh ?? tag.alarmLow;
						return (
							<Card
								key={tag.key}
								className={cn(
									"min-w-0 gap-1 px-4 py-3.5",
									tripped && "bg-danger-soft ring-1 ring-danger/60",
								)}
							>
								<Card.Header className="gap-0">
									<span className="font-mono text-xs text-muted">{tag.id}</span>
									<Card.Title className="truncate text-md">
										{tag.label}
									</Card.Title>
								</Card.Header>
								<Card.Content className="gap-1">
									<p
										className={cn(
											"font-mono text-2xl font-semibold tabular-nums",
											tripped && "text-danger",
										)}
									>
										{formatValue(tag, value)}
										<span className="ml-1 font-sans text-md font-normal text-muted">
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
									<p className="text-sm text-muted">
										Alarm limit {tag.alarmHigh !== undefined ? ">" : "<"}{" "}
										{limit} {tag.unit}
									</p>
								</Card.Content>
							</Card>
						);
					})}
				</div>

				<div className="flex flex-col gap-layout-sm">
					<Panel
						title="Event Log"
						icon={<ScrollText />}
						action={
							<Chip size="sm" variant="soft">
								{aiView ? "SCADA + FaultLine" : "SCADA only"}
							</Chip>
						}
						bodyClassName="gap-0 p-0"
					>
						<ol className="flex max-h-72 flex-col overflow-y-auto">
							{events.map((event) => (
								<li
									key={`${event.at}-${event.text}`}
									className="flex items-start gap-element border-b border-separator px-4 py-2.5 text-md last:border-b-0"
								>
									<span className="mt-0.5 font-mono text-sm text-muted tabular-nums">
										{plantClock(event.at)}
									</span>
									<span className="mt-2">
										<ToneDot tone={event.tone} />
									</span>
									<span className="min-w-0">
										{event.text}
										{event.source === "ai" && (
											<Chip
												size="sm"
												color="accent"
												variant="soft"
												className="ml-1.5"
											>
												AI
											</Chip>
										)}
									</span>
								</li>
							))}
						</ol>
					</Panel>

					<Panel title="Early Warning in This Scenario" icon={<Timer />}>
						<div className="relative h-8 overflow-hidden rounded-full bg-default">
							<div
								className="absolute inset-y-0 left-0 bg-accent/20"
								style={{ width: `${(t / CYCLE_SECONDS) * 100}%` }}
							/>
							<div
								className="absolute inset-y-0 w-0.5 bg-warning"
								style={{
									left: `${(AI_WARNING_SECOND / CYCLE_SECONDS) * 100}%`,
								}}
							/>
							<div
								className="absolute inset-y-0 w-0.5 bg-danger"
								style={{
									left: `${(SCADA_TRIP_SECOND / CYCLE_SECONDS) * 100}%`,
								}}
							/>
						</div>
						<div className="flex flex-col gap-1 text-md text-muted">
							<span className="flex items-center gap-element">
								<ToneDot tone="warn" />
								FaultLine warning at {plantClock(AI_WARNING_SECOND)}
							</span>
							<span className="flex items-center gap-element">
								<ToneDot tone="bad" />
								SCADA alarm at {plantClock(SCADA_TRIP_SECOND)}
							</span>
							<span className="font-semibold text-foreground">
								{plantLeadMinutes()} minutes earlier with FaultLine
							</span>
						</div>
					</Panel>
				</div>
			</div>

			<div className="on-chrome sticky bottom-3 z-30 rounded-panel border border-chrome-border bg-chrome text-chrome-foreground">
				<div className="flex flex-wrap items-center justify-between gap-element px-4 py-2.5">
					<div className="flex flex-wrap items-center gap-element">
						<Button
							size="sm"
							variant={running ? "danger" : "primary"}
							onPress={toggle}
							className="min-w-24"
						>
							{running ? (
								<Pause className="size-4" />
							) : (
								<Play className="size-4" />
							)}
							{running ? "Pause" : "Run"}
						</Button>
						<Button
							size="sm"
							variant="secondary"
							onPress={reset}
							aria-label="Restart"
						>
							<RotateCcw className="size-4" />
							<span className="hidden sm:inline">Restart</span>
						</Button>
						<Button
							size="sm"
							variant="secondary"
							onPress={() => jumpTo(Math.max(0, AI_WARNING_SECOND - 4))}
						>
							<FastForward className="size-4" />
							Skip to Drift
						</Button>
					</div>
					<div className="flex flex-wrap items-center gap-x-layout gap-y-1 font-mono text-sm">
						<span className="hidden sm:inline">
							<span className="text-chrome-muted">Status </span>
							<span
								className={running ? "text-chrome-foreground" : "text-warning"}
							>
								{running ? "Running" : "Paused"}
							</span>
						</span>
						<span className="hidden sm:inline">
							<span className="text-chrome-muted">Speed </span>1 s ={" "}
							{PLANT_MINUTES_PER_SECOND} min
						</span>
						<span>
							<span className="text-chrome-muted">Plant time </span>
							<span className="text-chrome-foreground tabular-nums">
								{plantClock(t)}
							</span>
						</span>
					</div>
				</div>
			</div>
		</main>
	);
}
