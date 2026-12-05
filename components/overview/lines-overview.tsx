"use client";

import { buttonVariants, Card, Chip, Label, Meter } from "@heroui/react";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { type Tone, ToneDot, toneColor } from "@/components/hmi";
import { useDemoClock } from "@/hooks/use-demo-clock";
import {
	AI_WARNING_SECOND,
	RISK_LABEL,
	type RiskLevel,
	riskAt,
	riskLevel,
	sampleAt,
} from "@/lib/demo-data";
import { cn } from "@/lib/utils";

const levelTone: Record<RiskLevel, Tone> = {
	normal: "ok",
	degrading: "warn",
	fault: "bad",
};

type Line = {
	id: string;
	name: string;
	risk: number;
	power: number;
	flow: number;
	live?: boolean;
};

export function LinesOverview() {
	const { t } = useDemoClock(AI_WARNING_SECOND - 6);
	const sample = sampleAt(t);

	const lines: Line[] = [
		{
			id: "IF-1",
			name: "Line 1 · 12 t furnace",
			risk: 9 + Math.round(Math.sin(t / 7) * 2),
			power: 4310 + Math.round(Math.sin(t / 5) * 60),
			flow: 36.4 + Math.sin(t / 3) * 0.4,
		},
		{
			id: "IF-2",
			name: "Line 2 · 15 t furnace",
			risk: riskAt(t),
			power: Math.round(sample.power),
			flow: sample.waterFlow,
			live: true,
		},
		{
			id: "IF-3",
			name: "Line 3 · 15 t furnace",
			risk: 12 + Math.round(Math.cos(t / 6) * 2),
			power: 5020 + Math.round(Math.cos(t / 4) * 70),
			flow: 41.2 + Math.cos(t / 3) * 0.4,
		},
	];

	return (
		<div className="grid gap-layout-sm md:grid-cols-3">
			{lines.map((line, index) => {
				const level = riskLevel(line.risk);
				return (
					<div key={line.id}>
						<Card
							className={cn(
								"h-full gap-element px-5 py-4 transition-transform duration-200 hover:-translate-y-0.5",
								level === "degrading" && "ring-1 ring-warning/70",
								level === "fault" && "ring-1 ring-danger/60",
							)}
						>
							<Card.Header className="flex-row items-start justify-between gap-element">
								<div>
									<Card.Title className="font-mono text-lg font-semibold">
										{line.id}
									</Card.Title>
									<Card.Description>{line.name}</Card.Description>
								</div>
								<Chip
									color={toneColor[levelTone[level]]}
									variant="soft"
									size="sm"
								>
									<ToneDot tone={levelTone[level]} />
									{RISK_LABEL[level]}
								</Chip>
							</Card.Header>
							<Card.Content className="gap-element">
								<div className="grid grid-cols-2 gap-element font-mono text-md">
									<div>
										<p className="font-sans text-sm text-muted">Power</p>
										<p className="tabular-nums">{line.power} kW</p>
									</div>
									<div>
										<p className="font-sans text-sm text-muted">Cooling Flow</p>
										<p className="tabular-nums">{line.flow.toFixed(1)} m³/h</p>
									</div>
								</div>
								<Meter
									value={line.risk}
									color={toneColor[levelTone[level]]}
									size="sm"
									aria-label={`${line.id} failure risk`}
								>
									<Label className="text-sm text-muted">Failure Risk</Label>
									<Meter.Output className="font-mono text-sm" />
									<Meter.Track>
										<Meter.Fill />
									</Meter.Track>
								</Meter>
							</Card.Content>
							<Card.Footer>
								{line.live ? (
									<Link
										href="/plant"
										className={buttonVariants({
											size: "sm",
											variant: "secondary",
										})}
									>
										Open Live View
										<ArrowRight className="size-4" />
									</Link>
								) : (
									<p className="text-md text-muted">Inside learned normal</p>
								)}
							</Card.Footer>
						</Card>
					</div>
				);
			})}
		</div>
	);
}
