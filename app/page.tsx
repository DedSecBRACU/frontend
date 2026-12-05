import {
	ArrowRight,
	BellOff,
	BrainCircuit,
	Cable,
	Factory,
	Gauge,
	Languages,
	PlugZap,
	Zap,
} from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import { plantLeadMinutes } from "@/lib/demo-data";

const capabilities = [
	{
		icon: BrainCircuit,
		title: "Predict failures early",
		body: "Reads current, vibration, temperature, flow and power together. Spots the slow drift a single-threshold alarm cannot see, and warns before the trip.",
	},
	{
		icon: Zap,
		title: "Cut energy waste",
		body: "Tracks kWh per tonne, power factor and peak-hour load for every heat, and flags the batches and machines that waste energy.",
	},
	{
		icon: Languages,
		title: "One root cause, in Bangla",
		body: "When a line trips and 50 alarms flood the screen, Faultline groups them into one probable cause with step-by-step checks in Bangla and English.",
	},
];

const steps = [
	{
		icon: Cable,
		title: "Tap in, read-only",
		body: "A small edge gateway reads the PLC and SCADA tags you already have over Modbus TCP/RTU, OPC-UA or MQTT. Nothing is rewired and nothing is written back.",
	},
	{
		icon: Gauge,
		title: "Learn the machine's normal",
		body: "Models learn how each machine behaves in healthy operation, then score every second of live data against that baseline.",
	},
	{
		icon: BellOff,
		title: "Act before the trip",
		body: "Operators get a ranked risk, the likely component and what to check, on the screen and by SMS, instead of a flood of red alarms.",
	},
];

const plans = [
	{
		name: "Line",
		price: "15,000",
		scope: "1 production line, up to 60 tags",
		features: ["Predictive alerts", "Bangla/English root cause", "SMS alerts"],
	},
	{
		name: "Plant",
		price: "25,000",
		scope: "Up to 3 lines, up to 200 tags",
		features: [
			"Everything in Line",
			"Energy and peak-load reports",
			"Shift reports",
		],
	},
	{
		name: "Group",
		price: "35,000",
		scope: "Multi-line plants and groups",
		features: [
			"Everything in Plant",
			"Copilot on plant history",
			"Priority support",
		],
	},
];

export default function Page() {
	const lead = plantLeadMinutes();

	return (
		<main className="mx-auto flex w-full max-w-6xl flex-col gap-16 px-layout-sm py-12 sm:px-layout">
			<section className="flex flex-col gap-layout">
				<Badge variant="outline" className="w-fit">
					<Factory />
					AI sidecar for the SCADA your factory already runs
				</Badge>
				<h1 className="max-w-4xl text-4xl font-semibold tracking-tight text-balance sm:text-6xl">
					Know a furnace or motor is failing before the alarm trips.
				</h1>
				<p className="max-w-2xl text-lg leading-8 text-muted-foreground">
					Bangladeshi melt shops, textile mills and factories run PLCs that only
					alarm after a fixed limit is crossed, when the coil is already
					overheating or the batch is already lost. Faultline adds a read-only
					AI layer on top: early warnings, one clear root cause, and fix steps
					in Bangla.
				</p>
				<div className="flex flex-wrap gap-element">
					<Button
						size="lg"
						render={<Link href="/plant" />}
						nativeButton={false}
					>
						Open the live plant demo
						<ArrowRight />
					</Button>
					<Button
						size="lg"
						variant="outline"
						render={<Link href="/alarms" />}
						nativeButton={false}
					>
						See alarm triage
					</Button>
				</div>
				<p className="text-md text-muted-foreground">
					In the demo scenario, Faultline warns about {lead} minutes of plant
					time before the legacy alarm trips.
				</p>
			</section>

			<section className="grid gap-layout-sm md:grid-cols-3">
				{capabilities.map((item) => (
					<Card key={item.title}>
						<CardHeader>
							<item.icon className="size-6 text-primary" />
							<CardTitle className="text-lg">{item.title}</CardTitle>
						</CardHeader>
						<CardContent>
							<p className="text-md leading-7 text-muted-foreground">
								{item.body}
							</p>
						</CardContent>
					</Card>
				))}
			</section>

			<section className="flex flex-col gap-layout">
				<div className="flex flex-col gap-element">
					<p className="text-md font-medium text-primary">How it works</p>
					<h2 className="text-3xl font-semibold tracking-tight">
						No rip-and-replace. Plug in beside the PLC.
					</h2>
				</div>
				<ol className="grid gap-layout-sm md:grid-cols-3">
					{steps.map((step, index) => (
						<li
							key={step.title}
							className="flex flex-col gap-element rounded-xl border p-layout"
						>
							<div className="flex items-center gap-element">
								<span className="flex size-8 items-center justify-center rounded-full bg-muted font-mono text-md">
									{index + 1}
								</span>
								<step.icon className="size-5 text-primary" />
							</div>
							<h3 className="text-lg font-medium">{step.title}</h3>
							<p className="text-md leading-7 text-muted-foreground">
								{step.body}
							</p>
						</li>
					))}
				</ol>
			</section>

			<section className="grid gap-layout md:grid-cols-2">
				<div className="flex flex-col gap-element">
					<p className="text-md font-medium text-primary">Who it is for</p>
					<h2 className="text-3xl font-semibold tracking-tight">
						Plants where one stop costs lakhs
					</h2>
					<p className="text-md leading-7 text-muted-foreground">
						First: induction-furnace melt shops and steel re-rolling mills,
						where a coil cooling failure can stop a furnace mid-heat. Next: RMG
						dyeing and finishing, cold storage, pharma and bottling lines.
					</p>
					<ul className="flex flex-col gap-1 text-md text-muted-foreground">
						<li>
							· Nearly 200 steel mills, 40 of them large (The Financial Express,
							Sep 2025)
						</li>
						<li>
							· About 95% of hot-rolling steel plants melt with induction
							furnaces (The Financial Express, Dec 2025)
						</li>
						<li>
							· Industrial power rose to ৳11.56 off-peak and ৳16.06 peak per kWh
							in June 2026 (IEEFA)
						</li>
					</ul>
				</div>
				<div className="flex flex-col gap-element">
					<p className="text-md font-medium text-primary">UN SDG</p>
					<h2 className="text-3xl font-semibold tracking-tight">
						Target 9.4 and 7.3
					</h2>
					<p className="text-md leading-7 text-muted-foreground">
						Retrofit existing industry with cleaner, more efficient processes
						(9.4) and improve energy efficiency (7.3), measured as fewer
						unplanned downtime hours and fewer kWh per tonne.
					</p>
					<Button
						variant="link"
						className="w-fit px-0"
						render={<Link href="/impact" />}
						nativeButton={false}
					>
						See impact and ROI
						<ArrowRight />
					</Button>
				</div>
			</section>

			<section className="flex flex-col gap-layout">
				<div className="flex flex-col gap-element">
					<p className="text-md font-medium text-primary">Proposed pricing</p>
					<h2 className="text-3xl font-semibold tracking-tight">
						One avoided breakdown pays for the year
					</h2>
					<p className="max-w-2xl text-md leading-7 text-muted-foreground">
						One-time onboarding and edge gateway: ৳25,000 to ৳40,000 per line.
						Then a monthly subscription. Sold and installed through local PLC
						and automation vendors, who earn a recurring revenue share.
					</p>
				</div>
				<div className="grid gap-layout-sm md:grid-cols-3">
					{plans.map((plan) => (
						<Card key={plan.name}>
							<CardHeader>
								<CardTitle className="text-lg">{plan.name}</CardTitle>
								<CardDescription className="text-md">
									{plan.scope}
								</CardDescription>
							</CardHeader>
							<CardContent>
								<p className="text-3xl font-semibold">
									৳{plan.price}
									<span className="text-md font-normal text-muted-foreground">
										{" "}
										/ month
									</span>
								</p>
								<ul className="flex flex-col gap-1 text-md text-muted-foreground">
									{plan.features.map((feature) => (
										<li key={feature}>· {feature}</li>
									))}
								</ul>
							</CardContent>
						</Card>
					))}
				</div>
			</section>

			<section className="flex flex-col items-start gap-element rounded-xl border border-dashed p-layout">
				<PlugZap className="size-6 text-primary" />
				<h2 className="text-xl font-semibold">About this prototype</h2>
				<p className="max-w-3xl text-md leading-7 text-muted-foreground">
					This is the Round 1 frontend mockup. Every value comes from a scripted
					scenario generated in your browser. There is no backend, database or
					AI model yet. The working product is built during the Aethermind build
					phase, December 11 to 20, 2026.
				</p>
			</section>
		</main>
	);
}
