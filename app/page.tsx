import { buttonVariants, Card, Chip } from "@heroui/react";
import {
	Activity,
	ArrowRight,
	Check,
	Cpu,
	Factory,
	Languages,
	Leaf,
	Wallet,
	Workflow,
	Zap,
} from "lucide-react";
import Link from "next/link";
import { Panel, ReadoutBoard } from "@/components/hmi";
import { LinesOverview } from "@/components/overview/lines-overview";
import {
	AlertMini,
	BaselineMini,
	EnergyScene,
	FactoryScene,
	TapInMini,
} from "@/components/scenes";
import { plantLeadMinutes } from "@/lib/demo-data";
import { cn } from "@/lib/utils";

const capabilities = [
	{
		icon: Activity,
		title: "Predict Failures Early",
		tags: ["Vibration", "Flow", "Current", "Temperature"],
		body: "Reads current, vibration, temperature, flow and power together. Spots the slow drift a single-threshold alarm cannot see, and warns before the trip.",
	},
	{
		icon: Zap,
		title: "Cut Energy Waste",
		tags: ["kWh per Tonne", "Power Factor", "Peak Load"],
		body: "Tracks kWh per tonne, power factor and peak-hour load for every heat, and flags the batches and machines that waste energy.",
	},
	{
		icon: Languages,
		title: "One Root Cause, in Bangla",
		tags: ["বাংলা", "English", "SOP Steps"],
		body: "When a line trips and 50 alarms flood the screen, FaultLine groups them into one probable cause with step-by-step checks in Bangla and English.",
	},
];

const steps = [
	{
		scene: TapInMini,
		title: "Tap In, Read-Only",
		body: "A small edge gateway reads the PLC and SCADA tags you already have over Modbus TCP/RTU, OPC-UA or MQTT. Nothing is rewired and nothing is written back.",
	},
	{
		scene: BaselineMini,
		title: "Learn the Machine's Normal",
		body: "Models learn how each machine behaves in healthy operation, then score every second of live data against that baseline.",
	},
	{
		scene: AlertMini,
		title: "Act Before the Trip",
		body: "Operators get a ranked risk, the likely component and what to check, on the screen and by SMS, instead of a flood of red alarms.",
	},
];

const facts = [
	{
		value: "~200",
		text: "steel mills in Bangladesh, 40 of them large",
		source: "The Financial Express, Sep 2025",
	},
	{
		value: "~95%",
		text: "of hot-rolling steel plants melt with induction furnaces",
		source: "The Financial Express, Dec 2025",
	},
	{
		value: "৳16.06",
		text: "per kWh peak industrial tariff from June 2026 (৳11.56 off-peak)",
		source: "IEEFA, Jul 2026",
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
		<main className="mx-auto flex w-full max-w-7xl flex-col gap-layout px-layout-sm py-layout sm:px-layout">
			<Card className="grid gap-0 overflow-hidden p-0 lg:grid-cols-[1.25fr_1fr]">
				<div className="flex flex-col gap-layout-sm px-6 py-7 sm:px-10 sm:py-10">
					<h1 className="max-w-4xl text-3xl tracking-tight text-balance sm:text-5xl">
						Know a Furnace or Motor Is Failing Before the Alarm Trips
					</h1>
					<p className="font-heading text-lg font-medium sm:text-xl">
						AI Sidecar for the SCADA Your Factory Already Runs
					</p>
					<p className="max-w-3xl text-md leading-7 text-muted sm:text-lg sm:leading-8">
						Bangladeshi melt shops, textile mills and factories run PLCs that
						only alarm after a fixed limit is crossed, when the coil is already
						overheating or the batch is already lost. FaultLine adds a read-only
						AI layer on top: early warnings, one clear root cause, and fix steps
						in Bangla.
					</p>
					<div className="flex flex-wrap gap-element">
						<Link href="/plant" className={buttonVariants({ size: "lg" })}>
							Open the Live Plant
							<ArrowRight className="size-4" />
						</Link>
						<Link
							href="/alarms"
							className={buttonVariants({ size: "lg", variant: "outline" })}
						>
							See Alarm Triage
						</Link>
					</div>
				</div>
				<div className="flex items-center border-t border-border bg-surface-secondary px-6 py-6 lg:border-t-0 lg:border-l">
					<FactoryScene className="mx-auto w-full max-w-xl" />
				</div>
			</Card>

			<div className="flex flex-col gap-layout-sm">
				<h2 className="text-xl font-semibold">Plant Status</h2>
				<ReadoutBoard
					primary={{
						label: "Early Warning",
						value: `${lead} min`,
						tone: "info",
					}}
					strips={[
						{ label: "Plant", value: "MELT-SHOP-02" },
						{ label: "State", value: "RUN", tone: "ok", dot: true },
						{ label: "Lines Monitored", value: "3 / 3" },
					]}
				/>
			</div>

			<div className="flex flex-col gap-layout-sm">
				<h2 className="text-xl font-semibold">Lines at a Glance</h2>
				<LinesOverview />
			</div>

			<div>
				<Panel title="How FaultLine Works" icon={<Workflow />}>
					<ol className="grid gap-layout md:grid-cols-3">
						{steps.map((step, index) => (
							<li key={step.title} className="flex flex-col gap-element">
								<div className="rounded-control border border-border bg-surface-secondary p-3">
									<step.scene />
								</div>
								<div className="flex items-center gap-element">
									<span className="flex size-7 items-center justify-center rounded-control bg-chrome font-mono text-sm font-semibold text-chrome-foreground">
										{index + 1}
									</span>
									<h3 className="text-lg font-semibold">{step.title}</h3>
								</div>
								<p className="text-md leading-7 text-muted">{step.body}</p>
							</li>
						))}
					</ol>
				</Panel>
			</div>

			<div>
				<Panel title="What It Does" icon={<Cpu />}>
					<div className="grid gap-layout md:grid-cols-3">
						{capabilities.map((item) => (
							<div
								key={item.title}
								className="flex flex-col gap-element rounded-panel border border-border p-5"
							>
								<span className="flex size-10 items-center justify-center rounded-control bg-accent text-accent-foreground">
									<item.icon className="size-5" />
								</span>
								<h3 className="text-lg font-semibold">{item.title}</h3>
								<p className="text-md leading-7 text-muted">{item.body}</p>
								<div className="mt-auto flex flex-wrap gap-1.5">
									{item.tags.map((tag) => (
										<Chip
											key={tag}
											size="sm"
											variant="soft"
											color="default"
											className={tag === "বাংলা" ? "font-bengali" : undefined}
										>
											{tag}
										</Chip>
									))}
								</div>
							</div>
						))}
					</div>
				</Panel>
			</div>

			<div className="grid gap-layout-sm lg:grid-cols-[1.4fr_1fr]">
				<Panel title="Who It Is For" icon={<Factory />}>
					<p className="text-md leading-7 text-muted">
						First: induction-furnace melt shops and steel re-rolling mills,
						where a coil cooling failure can stop a furnace mid-heat. Next: RMG
						dyeing and finishing, cold storage, pharma and bottling lines.
					</p>
					<div className="grid gap-layout-sm sm:grid-cols-3">
						{facts.map((fact) => (
							<div
								key={fact.value}
								className="flex flex-col gap-1 rounded-control border border-border bg-surface-secondary px-3 py-3"
							>
								<p className="font-mono text-2xl font-semibold">{fact.value}</p>
								<p className="text-md">{fact.text}</p>
								<p className="text-sm text-muted">{fact.source}</p>
							</div>
						))}
					</div>
				</Panel>
				<Panel title="UN SDG Targets 9.4 and 7.3" icon={<Leaf />}>
					<p className="text-md leading-7 text-muted">
						Retrofit existing industry with cleaner, more efficient processes
						(9.4) and improve energy efficiency (7.3), measured as fewer
						unplanned downtime hours and fewer kWh per tonne.
					</p>
					<EnergyScene className="mx-auto w-full max-w-72" />
					<Link
						href="/impact"
						className={buttonVariants({
							variant: "outline",
							className: "w-fit",
						})}
					>
						See Impact and ROI
						<ArrowRight className="size-4" />
					</Link>
				</Panel>
			</div>

			<div>
				<Panel
					title="Proposed Pricing · One Avoided Breakdown Pays for the Year"
					icon={<Wallet />}
				>
					<p className="max-w-3xl text-md leading-7 text-muted">
						One-time onboarding and edge gateway: ৳25,000 to ৳40,000 per line.
						Then a monthly subscription. Sold and installed through local PLC
						and automation vendors, who earn a recurring revenue share.
					</p>
					<div className="grid gap-layout-sm md:grid-cols-3">
						{plans.map((plan) => (
							<div
								key={plan.name}
								className={cn(
									"flex flex-col gap-element rounded-panel border border-border px-5 py-5",
									plan.name === "Plant" &&
										"border-foreground ring-1 ring-foreground",
								)}
							>
								<div>
									<p className="flex items-center justify-between gap-element text-lg font-semibold">
										{plan.name}
										{plan.name === "Plant" && (
											<Chip size="sm" color="accent" variant="primary">
												Best Fit for a Melt Shop
											</Chip>
										)}
									</p>
									<p className="text-md text-muted">{plan.scope}</p>
								</div>
								<p className="font-mono text-3xl font-semibold">
									৳{plan.price}
									<span className="font-sans text-md font-normal text-muted">
										{" "}
										/ month
									</span>
								</p>
								<ul className="flex flex-col gap-1 text-md text-muted">
									{plan.features.map((feature) => (
										<li key={feature} className="flex items-center gap-element">
											<Check className="size-4 shrink-0 text-foreground" />
											{feature}
										</li>
									))}
								</ul>
							</div>
						))}
					</div>
				</Panel>
			</div>
		</main>
	);
}
