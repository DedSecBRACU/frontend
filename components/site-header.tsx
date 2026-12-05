"use client";

import { Activity } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const links = [
	{ href: "/", label: "Overview" },
	{ href: "/plant", label: "Live plant" },
	{ href: "/alarms", label: "Alarm triage" },
	{ href: "/copilot", label: "Copilot" },
	{ href: "/impact", label: "Impact & ROI" },
];

export function SiteHeader() {
	const pathname = usePathname();

	return (
		<header className="sticky top-0 z-40 border-b bg-background/85 backdrop-blur">
			<div className="mx-auto flex w-full max-w-6xl flex-col gap-element px-layout-sm py-element sm:px-layout">
				<div className="flex items-center justify-between gap-element">
					<Link href="/" className="flex items-center gap-element">
						<span className="flex size-8 items-center justify-center rounded-md bg-primary text-primary-foreground">
							<Activity className="size-5" />
						</span>
						<span className="text-lg font-semibold tracking-tight">
							Faultline
						</span>
					</Link>
					<Badge variant="outline" className="text-xs">
						Prototype · simulated data
					</Badge>
				</div>
				<nav className="-mx-1 flex gap-1 overflow-x-auto pb-1">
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
									"shrink-0 rounded-md px-3 py-1.5 text-md transition-colors",
									active
										? "bg-muted font-medium text-foreground"
										: "text-muted-foreground hover:bg-muted/60 hover:text-foreground",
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
