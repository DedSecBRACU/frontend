"use client";

import { Chip } from "@heroui/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { FaultLineMark } from "@/components/logo";
import { cn } from "@/lib/utils";

const links = [
	{ href: "/", label: "Overview" },
	{ href: "/plant", label: "Live Plant" },
	{ href: "/alarms", label: "Alarm Triage" },
	{ href: "/copilot", label: "Copilot" },
	{ href: "/impact", label: "Impact & ROI" },
];

function useClock() {
	const [now, setNow] = useState<Date | null>(null);

	useEffect(() => {
		setNow(new Date());
		const id = window.setInterval(() => setNow(new Date()), 1000);
		return () => window.clearInterval(id);
	}, []);

	return now;
}

function StatusChip({ label, value }: { label: string; value: string }) {
	return (
		<Chip
			size="sm"
			variant="tertiary"
			className="gap-1.5 border border-chrome-border bg-transparent font-mono text-xs"
		>
			<span className="text-chrome-muted">{label}</span>
			<span className="relative flex size-1.5">
				<span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-75" />
				<span className="relative inline-flex size-1.5 rounded-full bg-emerald-400" />
			</span>
			<span className="font-semibold text-emerald-300">{value}</span>
		</Chip>
	);
}

export function SiteHeader() {
	const pathname = usePathname();
	const now = useClock();
	const time = now
		? now.toLocaleTimeString("en-GB", {
				hour: "2-digit",
				minute: "2-digit",
				second: "2-digit",
				timeZone: "Asia/Dhaka",
			})
		: "--:--:--";

	return (
		<header className="sticky top-0 z-40 bg-chrome text-chrome-foreground shadow-sm">
			<div className="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-x-layout gap-y-element px-layout-sm pt-3 sm:px-layout">
				<Link href="/" className="flex items-center gap-element">
					<FaultLineMark className="size-9" animated />
					<span className="text-xl font-bold tracking-tight">FaultLine</span>
					<span className="hidden text-md text-chrome-muted sm:inline">
						Industry Telemetry Copilot
					</span>
				</Link>
				<div className="flex flex-wrap items-center gap-element">
					<span className="hidden font-mono text-xs text-chrome-muted md:inline">
						MELT-SHOP-02
					</span>
					<StatusChip label="STATE" value="RUN" />
					<StatusChip label="LINK" value="ONLINE" />
					<span className="hidden font-mono text-xs text-chrome-foreground tabular-nums sm:inline">
						{time} BST
					</span>
				</div>
			</div>
			<nav className="mx-auto flex w-full max-w-7xl gap-1 overflow-x-auto px-layout-sm sm:px-layout">
				{links.map((link) => {
					const active =
						link.href === "/"
							? pathname === "/"
							: pathname.startsWith(link.href);
					return (
						<Link
							key={link.href}
							href={link.href}
							className={cn(
								"shrink-0 border-b-2 px-3 pt-3 pb-2 text-md transition-colors",
								active
									? "border-amber-400 font-medium text-chrome-foreground"
									: "border-transparent text-chrome-muted hover:text-chrome-foreground",
							)}
						>
							{link.label}
						</Link>
					);
				})}
			</nav>
		</header>
	);
}
