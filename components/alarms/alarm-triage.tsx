"use client";

import {
	BrainCircuit,
	CheckCircle2,
	ListChecks,
	RotateCcw,
	Search,
	ShieldAlert,
} from "lucide-react";
import { useState } from "react";
import { PageIntro } from "@/components/page-intro";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import {
	ALARM_FLOOD,
	type Alarm,
	GROUP_LABEL,
	type Lang,
	ROOT_CAUSE,
} from "@/lib/alarm-data";
import { cn } from "@/lib/utils";

const priorityClass: Record<Alarm["priority"], string> = {
	high: "text-red-500",
	medium: "text-amber-500",
	low: "text-muted-foreground",
};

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

	return (
		<main className="mx-auto flex w-full max-w-6xl flex-col gap-layout px-layout-sm py-10 sm:px-layout">
			<PageIntro
				eyebrow="Alarm triage"
				title="47 alarms in 60 seconds. One real problem."
			>
				When a line trips, legacy SCADA floods the operator with cascading
				alarms. Faultline groups alarms that move together, traces them back in
				time, and points to the one cause worth fixing first.
			</PageIntro>

			<div className="grid gap-layout-sm lg:grid-cols-[1fr_1.3fr]">
				<Card>
					<CardHeader>
						<CardTitle className="flex items-center gap-element text-lg">
							<ShieldAlert className="size-5 text-red-500" />
							Alarm list
							<Badge variant="destructive">{ALARM_FLOOD.length} active</Badge>
						</CardTitle>
						<CardDescription className="text-md">
							Furnace IF-2 · 09:47 · as the operator sees it today
						</CardDescription>
					</CardHeader>
					<CardContent>
						<div className="flex max-h-[28rem] flex-col overflow-y-auto rounded-lg border font-mono text-md">
							{ALARM_FLOOD.map((alarm, index) => (
								<div
									key={`${alarm.tag}-${index}`}
									className={cn(
										"grid grid-cols-[4.5rem_5.5rem_1fr] gap-element border-b px-3 py-1.5 last:border-b-0",
										grouped && alarm.group !== "cooling" && "opacity-40",
									)}
								>
									<span className="text-muted-foreground">{alarm.time}</span>
									<span className={priorityClass[alarm.priority]}>
										{alarm.tag}
									</span>
									<span className="truncate">{alarm.message}</span>
								</div>
							))}
						</div>
					</CardContent>
				</Card>

				<div className="flex flex-col gap-layout-sm">
					{!grouped ? (
						<Card className="border-dashed">
							<CardContent className="items-center gap-layout-sm py-10 text-center">
								<BrainCircuit className="size-10 text-primary" />
								<p className="text-lg font-medium">
									Let Faultline find the root cause
								</p>
								<p className="max-w-md text-md text-muted-foreground">
									Groups correlated alarms, checks which tag moved first, and
									matches the pattern to known failure modes of this furnace.
								</p>
								<Button size="lg" onClick={() => setGrouped(true)}>
									<Search />
									Analyze alarm flood
								</Button>
							</CardContent>
						</Card>
					) : (
						<>
							<Card>
								<CardHeader>
									<div className="flex flex-wrap items-center justify-between gap-element">
										<Badge variant="outline" className="text-md">
											{cause.confidence}
										</Badge>
										<div className="flex rounded-lg bg-muted p-1">
											{(["bn", "en"] as const).map((option) => (
												<button
													key={option}
													type="button"
													onClick={() => setLang(option)}
													aria-pressed={lang === option}
													className={cn(
														"rounded-md px-3 py-1 text-md",
														lang === option
															? "bg-background shadow-xs"
															: "text-muted-foreground",
														option === "bn" && "font-bengali",
													)}
												>
													{option === "bn" ? "বাংলা" : "English"}
												</button>
											))}
										</div>
									</div>
									<CardTitle
										className={cn(
											"text-xl leading-snug",
											lang === "bn" && "font-bengali",
										)}
									>
										{cause.title}
									</CardTitle>
								</CardHeader>
								<CardContent
									className={cn(
										"gap-layout-sm text-md leading-7",
										lang === "bn" && "font-bengali",
									)}
								>
									<p className="text-muted-foreground">{cause.summary}</p>
									<div className="flex flex-col gap-element">
										<p className="font-medium">{cause.evidenceTitle}</p>
										<ul className="flex flex-col gap-1 text-muted-foreground">
											{cause.evidence.map((line) => (
												<li key={line} className="flex gap-element">
													<CheckCircle2 className="mt-1.5 size-4 shrink-0 text-primary" />
													{line}
												</li>
											))}
										</ul>
									</div>
									<div className="flex flex-col gap-element">
										<p className="flex items-center gap-element font-medium">
											<ListChecks className="size-4 text-primary" />
											{cause.stepsTitle}
										</p>
										<ol className="flex flex-col gap-element">
											{cause.steps.map((step, index) => (
												<li key={step} className="flex gap-element">
													<span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-muted font-mono text-sm">
														{index + 1}
													</span>
													{step}
												</li>
											))}
										</ol>
									</div>
									<p className="rounded-lg border border-amber-500/40 bg-amber-500/10 px-3 py-2">
										{cause.note}
									</p>
								</CardContent>
							</Card>

							<Card size="sm">
								<CardHeader>
									<CardTitle className="text-md">Alarm groups</CardTitle>
								</CardHeader>
								<CardContent>
									{counts.map((item) => (
										<div
											key={item.group}
											className="flex items-center justify-between text-md"
										>
											<span
												className={cn(
													item.group === "cooling"
														? "font-medium"
														: "text-muted-foreground",
												)}
											>
												{GROUP_LABEL[item.group]}
												{item.group === "cooling" && " · root cause"}
											</span>
											<span className="tabular-nums">{item.count}</span>
										</div>
									))}
									<Button
										variant="ghost"
										size="sm"
										className="w-fit"
										onClick={() => setGrouped(false)}
									>
										<RotateCcw />
										Show raw flood again
									</Button>
								</CardContent>
							</Card>
						</>
					)}
				</div>
			</div>
		</main>
	);
}
