"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FaultLineMark } from "@/components/logo";
import { cn } from "@/lib/utils";

const links = [
	{ href: "/", label: "Overview" },
	{ href: "/plant", label: "Live Plant" },
	{ href: "/alarms", label: "Alarm Triage" },
	{ href: "/copilot", label: "Copilot" },
	{ href: "/impact", label: "Impact & ROI" },
];

export function SiteHeader() {
	const pathname = usePathname();

	return (
		<header className="on-chrome sticky top-0 z-40 border-b border-chrome-border bg-chrome text-chrome-foreground">
			<div className="mx-auto flex h-14 w-full max-w-7xl items-center gap-layout-sm px-layout-sm sm:px-layout">
				<Link href="/" className="flex shrink-0 items-center gap-element">
					<FaultLineMark className="size-8" animated />
					<span className="font-heading text-xl font-semibold tracking-tight">
						FaultLine
					</span>
					<span className="hidden text-md text-chrome-muted xl:inline">
						Industry Telemetry Copilot
					</span>
				</Link>
				<nav className="ml-auto flex h-full min-w-0 overflow-x-auto">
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
									"flex h-full shrink-0 items-center border-b-2 px-3 text-md transition-colors",
									active
										? "border-chrome-foreground font-medium text-chrome-foreground"
										: "border-transparent text-chrome-muted hover:text-chrome-foreground",
								)}
							>
								{link.label}
							</Link>
						);
					})}
				</nav>
			</div>
		</header>
	);
}
