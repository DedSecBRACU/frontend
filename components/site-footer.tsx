import { Avatar, Chip } from "@heroui/react";
import Link from "next/link";
import { FaultLineMark } from "@/components/logo";

const pages = [
	{ href: "/", label: "Overview" },
	{ href: "/plant", label: "Live Plant" },
	{ href: "/alarms", label: "Alarm Triage" },
	{ href: "/copilot", label: "Copilot" },
	{ href: "/impact", label: "Impact & ROI" },
];

const protocols = ["Modbus TCP/RTU", "OPC-UA", "MQTT", "Read-Only"];

export function SiteFooter() {
	return (
		<footer className="bg-chrome text-chrome-muted">
			<div className="mx-auto grid w-full max-w-7xl gap-layout px-layout-sm py-layout sm:px-layout md:grid-cols-[1.4fr_1fr_1fr]">
				<div className="flex flex-col gap-element">
					<div className="flex items-center gap-element">
						<FaultLineMark className="size-9" />
						<div>
							<p className="text-lg font-bold text-chrome-foreground">
								FaultLine
							</p>
							<p className="text-sm">Industry Telemetry Copilot</p>
						</div>
					</div>
					<p className="max-w-sm text-md">
						Early failure warnings and Bangla root-cause guidance on top of the
						PLC and SCADA a plant already runs.
					</p>
					<div className="flex flex-wrap gap-1.5">
						{protocols.map((item) => (
							<Chip
								key={item}
								size="sm"
								variant="tertiary"
								className="border border-chrome-border bg-transparent font-mono text-xs text-chrome-foreground"
							>
								{item}
							</Chip>
						))}
					</div>
				</div>
				<nav aria-label="Footer" className="flex flex-col gap-1.5 text-md">
					<p className="font-mono text-xs tracking-wider text-chrome-foreground">
						PAGES
					</p>
					{pages.map((page) => (
						<Link
							key={page.href}
							href={page.href}
							className="w-fit transition-colors hover:text-chrome-foreground"
						>
							{page.label}
						</Link>
					))}
				</nav>
				<div className="flex flex-col gap-element text-md">
					<p className="font-mono text-xs tracking-wider text-chrome-foreground">
						BUILT BY
					</p>
					<div className="flex items-center gap-element">
						<Avatar size="sm" className="ring-1 ring-chrome-border">
							<Avatar.Image src="/dedsec-logo.jpg" alt="Team DedSec logo" />
							<Avatar.Fallback>DS</Avatar.Fallback>
						</Avatar>
						<div>
							<p className="font-semibold text-chrome-foreground">
								Team DedSec
							</p>
							<p className="text-sm">BRAC University</p>
						</div>
					</div>
					<p className="text-sm">
						Aethermind 2026 · Industry and Enterprise Automation · SDG 9.4 and
						7.3
					</p>
				</div>
			</div>
		</footer>
	);
}
