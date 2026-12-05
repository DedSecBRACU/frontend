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
	BellRing,
	CheckCircle2,
	Layers,
	ListChecks,
	RotateCcw,
	Search,
	SearchCheck,
} from "lucide-react";
import { useState } from "react";
import { Panel, StatTile } from "@/components/hmi";
import { PageIntro } from "@/components/page-intro";
import { AlarmFunnelScene } from "@/components/scenes";
import {
	ALARM_FLOOD,
	type Alarm,
	GROUP_LABEL,
	type Lang,
	ROOT_CAUSE,
} from "@/lib/alarm-data";
import { cn } from "@/lib/utils";

const priorityColor = {
	high: "danger",
	medium: "warning",
	low: "default",
} as const;

const groupOrder: Alarm["group"][] = [
	"cooling",
	"furnace",
	"power",
	"auxiliary",
];

export function AlarmTriage() {
	const [grouped, setGrouped] = useState(false);
	const [lang, setLang] = useState<Lang>("bn");
	const cause = ROOT_CAUSE[lang];

	const counts = groupOrder.map((group) => ({
		group,
		count: ALARM_FLOOD.filter((alarm) => alarm.group === group).length,
	}));
	const high = ALARM_FLOOD.filter((alarm) => alarm.priority === "high").length;

	return (
		<main className="mx-auto flex w-full max-w-7xl flex-col gap-layout-sm px-layout-sm py-layout sm:px-layout">
			<PageIntro
				eyebrow="MELT-SHOP-02 · Furnace IF-2 · 09:47"
				title="47 Alarms in 60 Seconds. One Real Problem."
				scene={<AlarmFunnelScene />}
			>
				When a line trips, a standard SCADA screen floods the operator with
				cascading alarms. FaultLine groups alarms that move together, traces
				them back in time, and points to the one cause worth fixing first.
			</PageIntro>

			<div className="grid grid-cols-2 gap-layout-sm lg:grid-cols-4">
				<StatTile
					label="Active Alarms"
					value={ALARM_FLOOD.length}
					tone="bad"
					dot
				/>
				<StatTile label="High Priority" value={high} tone="bad" />
				<StatTile
					label="Alarm Groups"
					value={grouped ? counts.length : "-"}
					tone={grouped ? "info" : "plain"}
				/>
				<StatTile
					label="Root Cause"
					value={grouped ? "P-201" : "Unknown"}
					tone={grouped ? "warn" : "plain"}
					framed={grouped}
				/>
			</div>

			<div className="grid gap-layout-sm lg:grid-cols-[1fr_1.3fr]">
				<Panel
					title="Alarm List"
					icon={<BellRing />}
					action={
						<Chip color="danger" variant="soft" size="sm">
							{ALARM_FLOOD.length} Active
						</Chip>
					}
					bodyClassName="p-0"
				>
					<div className="flex max-h-[34rem] flex-col overflow-y-auto font-mono text-md">
						{ALARM_FLOOD.map((alarm, index) => (
							<div
								key={`${alarm.tag}-${index}`}
								className={cn(
									"grid grid-cols-[4.5rem_6rem_1fr] items-center gap-element border-b border-separator px-5 py-1.5 transition-opacity last:border-b-0",
									grouped && alarm.group !== "cooling" && "opacity-35",
									grouped && alarm.group === "cooling" && "bg-warning-soft",
								)}
							>
								<span className="text-muted">{alarm.time}</span>
								<Chip
									size="sm"
									variant="soft"
									color={priorityColor[alarm.priority]}
									className="w-fit font-mono"
								>
									{alarm.tag}
								</Chip>
								<span className="truncate">{alarm.message}</span>
							</div>
						))}
					</div>
				</Panel>
				{!grouped ? (
					<div key="idle">
						<Card className="h-full items-center justify-center gap-layout-sm px-6 py-10 text-center">
							<AlarmFunnelScene className="w-full max-w-64" />
							<Card.Header className="items-center">
								<Card.Title className="text-xl">
									Let FaultLine Find the Root Cause
								</Card.Title>
								<Card.Description className="max-w-md text-md">
									Groups correlated alarms, checks which tag moved first, and
									matches the pattern to known failure modes of this furnace.
								</Card.Description>
							</Card.Header>
							<Button size="lg" onPress={() => setGrouped(true)}>
								<Search className="size-4" />
								Analyze Alarm Flood
							</Button>
						</Card>
					</div>
				) : (
					<div key="result" className="flex flex-col gap-layout-sm">
						<Panel
							title={
								<span className={cn(lang === "bn" && "font-bengali")}>
									{cause.title}
								</span>
							}
							action={
								<ToggleButtonGroup
									size="sm"
									selectionMode="single"
									disallowEmptySelection
									selectedKeys={new Set([lang])}
									onSelectionChange={(keys) =>
										setLang(keys.has("en") ? "en" : "bn")
									}
									aria-label="Language"
								>
									<ToggleButton id="bn" className="font-bengali">
										বাংলা
									</ToggleButton>
									<ToggleButton id="en">
										<ToggleButtonGroup.Separator />
										English
									</ToggleButton>
								</ToggleButtonGroup>
							}
							bodyClassName={cn(
								"text-md leading-7",
								lang === "bn" && "font-bengali",
							)}
						>
							<Chip color="warning" variant="soft" className="w-fit">
								{cause.confidence}
							</Chip>
							<p className="text-muted">{cause.summary}</p>
							<div className="flex flex-col gap-element">
								<p className="font-semibold">{cause.evidenceTitle}</p>
								<ul className="flex flex-col gap-1 text-muted">
									{cause.evidence.map((line) => (
										<li key={line} className="flex gap-element">
											<CheckCircle2 className="mt-1.5 size-4 shrink-0 text-success" />
											{line}
										</li>
									))}
								</ul>
							</div>
							<div className="flex flex-col gap-element">
								<p className="flex items-center gap-element font-semibold">
									<ListChecks className="size-4 text-accent" />
									{cause.stepsTitle}
								</p>
								<ol className="flex flex-col gap-element">
									{cause.steps.map((step, index) => (
										<li key={step} className="flex gap-element">
											<span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-chrome font-mono text-sm text-chrome-foreground">
												{index + 1}
											</span>
											{step}
										</li>
									))}
								</ol>
							</div>
							<Alert status="warning">
								<Alert.Indicator />
								<Alert.Content>
									<Alert.Description>{cause.note}</Alert.Description>
								</Alert.Content>
							</Alert>
						</Panel>

						<Panel title="Alarm Groups" icon={<Layers />}>
							{counts.map((item) => (
								<Meter
									key={item.group}
									value={item.count}
									maxValue={ALARM_FLOOD.length}
									size="sm"
									color={item.group === "cooling" ? "warning" : "default"}
									aria-label={GROUP_LABEL[item.group]}
								>
									<Label
										className={cn(
											"text-sm",
											item.group === "cooling" ? "font-semibold" : "text-muted",
										)}
									>
										{GROUP_LABEL[item.group]}
										{item.group === "cooling" && " · Root Cause"}
									</Label>
									<Meter.Output className="font-mono text-sm">
										{item.count}
									</Meter.Output>
									<Meter.Track>
										<Meter.Fill />
									</Meter.Track>
								</Meter>
							))}
							<Button
								variant="ghost"
								size="sm"
								className="w-fit"
								onPress={() => setGrouped(false)}
							>
								<RotateCcw className="size-4" />
								Show Raw Flood Again
							</Button>
						</Panel>
					</div>
				)}
			</div>
		</main>
	);
}
