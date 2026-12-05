"use client";

import { Card, Chip } from "@heroui/react";
import { useMotionValueEvent, useSpring } from "motion/react";
import { type ReactNode, useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export function RollingNumber({
	value,
	format,
}: {
	value: number;
	format: (value: number) => string;
}) {
	const spring = useSpring(value, { stiffness: 90, damping: 20 });
	const [text, setText] = useState(() => format(value));

	useEffect(() => {
		spring.set(value);
	}, [spring, value]);

	useMotionValueEvent(spring, "change", (latest) => setText(format(latest)));

	return <span className="tabular-nums">{text}</span>;
}

type PanelProps = {
	title: ReactNode;
	icon?: ReactNode;
	action?: ReactNode;
	className?: string;
	bodyClassName?: string;
	children: ReactNode;
};

export function Panel({
	title,
	icon,
	action,
	className,
	bodyClassName,
	children,
}: PanelProps) {
	return (
		<Card className={cn("min-w-0 gap-0 p-0", className)}>
			<Card.Header className="flex-row flex-wrap items-center justify-between gap-element border-b border-separator px-5 py-3">
				<Card.Title className="text-md font-semibold">{title}</Card.Title>
				{action}
			</Card.Header>
			<Card.Content className={cn("gap-layout-sm p-5", bodyClassName)}>
				{children}
			</Card.Content>
		</Card>
	);
}

export type Tone = "ok" | "warn" | "bad" | "info" | "plain";

export const toneColor = {
	ok: "success",
	warn: "warning",
	bad: "danger",
	info: "accent",
	plain: "default",
} as const;

const toneDot: Record<Tone, string> = {
	ok: "bg-success",
	warn: "bg-warning",
	bad: "bg-danger",
	info: "bg-accent",
	plain: "bg-muted/50",
};

const toneText: Record<Tone, string> = {
	ok: "text-success",
	warn: "text-amber-600",
	bad: "text-danger",
	info: "text-accent",
	plain: "text-foreground",
};

const toneCard: Record<Tone, string> = {
	ok: "ring-1 ring-success/40",
	warn: "ring-1 ring-warning/70 bg-warning-soft",
	bad: "ring-1 ring-danger/60 bg-danger-soft",
	info: "ring-1 ring-accent/40",
	plain: "",
};

type StatTileProps = {
	label: string;
	value: ReactNode;
	note?: ReactNode;
	tone?: Tone;
	dot?: boolean;
	framed?: boolean;
	className?: string;
};

export function StatTile({
	label,
	value,
	note,
	tone = "plain",
	dot = false,
	framed = false,
	className,
}: StatTileProps) {
	return (
		<Card
			className={cn(
				"min-w-0 gap-1 px-5 py-4 transition-transform duration-200 hover:-translate-y-0.5",
				framed && toneCard[tone],
				className,
			)}
		>
			<Card.Description className="font-medium">{label}</Card.Description>
			<p
				className={cn(
					"flex items-center gap-element truncate font-mono text-2xl font-semibold tabular-nums",
					toneText[tone],
				)}
			>
				{dot && (
					<span className="relative flex size-3 shrink-0">
						<span
							className={cn(
								"absolute inline-flex size-full animate-ping rounded-full opacity-60",
								toneDot[tone],
							)}
						/>
						<span
							className={cn(
								"relative inline-flex size-3 rounded-full",
								toneDot[tone],
							)}
						/>
					</span>
				)}
				{value}
			</p>
			{note && <p className="text-sm text-muted">{note}</p>}
		</Card>
	);
}

export function ToneDot({ tone }: { tone: Tone }) {
	return (
		<span className={cn("size-2.5 shrink-0 rounded-full", toneDot[tone])} />
	);
}

export function StatusChip({
	tone,
	children,
}: {
	tone: Tone;
	children: ReactNode;
}) {
	return (
		<Chip color={toneColor[tone]} variant="soft" size="sm">
			{children}
		</Chip>
	);
}
