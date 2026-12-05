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
	action,
	className,
	bodyClassName,
	children,
}: PanelProps) {
	return (
		<Card className={cn("min-w-0 gap-0 p-0", className)}>
			<Card.Header className="min-h-11 flex-row flex-wrap items-center justify-between gap-element rounded-t-[7px] border-b border-border bg-surface-secondary px-4 py-2">
				<Card.Title className="text-md">{title}</Card.Title>
				{action}
			</Card.Header>
			<Card.Content className={cn("gap-layout-sm p-4", bodyClassName)}>
				{children}
			</Card.Content>
		</Card>
	);
}

export type Tone = "ok" | "warn" | "bad" | "info" | "plain";

export const toneColor = {
	ok: "default",
	warn: "warning",
	bad: "danger",
	info: "default",
	plain: "default",
} as const;

const toneDot: Record<Tone, string> = {
	ok: "bg-success",
	warn: "bg-warning",
	bad: "bg-danger",
	info: "bg-foreground/60",
	plain: "bg-muted/50",
};

const toneText: Record<Tone, string> = {
	ok: "text-foreground",
	warn: "text-warning-ink",
	bad: "text-danger",
	info: "text-foreground",
	plain: "text-foreground",
};

const toneFrame: Record<Tone, string> = {
	ok: "",
	warn: "border-warning bg-warning-soft",
	bad: "border-danger bg-danger-soft",
	info: "",
	plain: "",
};

const toneStrip: Record<Tone, string> = {
	ok: "",
	warn: "bg-warning-soft",
	bad: "bg-danger-soft",
	info: "",
	plain: "",
};

const abnormal = (tone: Tone) => tone === "warn" || tone === "bad";

export function StatusLamp({
	tone,
	size = "md",
}: {
	tone: Tone;
	size?: "sm" | "md";
}) {
	const box = size === "sm" ? "size-2" : "size-2.5";
	return (
		<span className={cn("relative flex shrink-0", box)}>
			{abnormal(tone) && (
				<span
					className={cn(
						"absolute inline-flex size-full animate-ping rounded-full opacity-60",
						toneDot[tone],
					)}
				/>
			)}
			<span
				className={cn(
					"relative inline-flex size-full rounded-full",
					toneDot[tone],
				)}
			/>
		</span>
	);
}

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
				"min-w-0 gap-1 px-4 py-3.5",
				framed && toneFrame[tone],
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
				{dot && <StatusLamp tone={tone} />}
				{value}
			</p>
			{note && <p className="text-sm text-muted">{note}</p>}
		</Card>
	);
}

function PrimaryReadout({
	label,
	value,
	note,
	tone = "plain",
	dot = false,
	framed = false,
}: StatTileProps) {
	return (
		<Card
			className={cn(
				"min-w-0 justify-between gap-layout-sm px-4 py-3.5",
				framed && toneFrame[tone],
			)}
		>
			<Card.Description className="text-md font-medium text-muted">
				{label}
			</Card.Description>
			<div className="flex flex-col gap-1">
				<p
					className={cn(
						"flex items-center gap-3 truncate font-mono text-4xl font-semibold tabular-nums sm:text-5xl",
						toneText[tone],
					)}
				>
					{dot && <StatusLamp tone={tone} />}
					{value}
				</p>
				{note && <p className="text-md text-muted">{note}</p>}
			</div>
		</Card>
	);
}

function ReadoutStrip({
	label,
	value,
	note,
	tone = "plain",
	dot = false,
	framed = false,
}: StatTileProps) {
	return (
		<div
			className={cn(
				"flex min-h-14 items-center justify-between gap-layout-sm border-b border-separator px-4 py-2.5 first:rounded-t-[7px] last:rounded-b-[7px] last:border-b-0",
				framed && toneStrip[tone],
			)}
		>
			<div className="flex min-w-0 flex-col">
				<p className="flex items-center gap-element text-md font-medium">
					{dot && <StatusLamp tone={tone} size="sm" />}
					{label}
				</p>
				{note && <p className="truncate text-sm text-muted">{note}</p>}
			</div>
			<p
				className={cn(
					"shrink-0 truncate font-mono text-xl font-semibold tabular-nums",
					toneText[tone],
				)}
			>
				{value}
			</p>
		</div>
	);
}

export function ReadoutBoard({
	primary,
	strips,
}: {
	primary: StatTileProps;
	strips: StatTileProps[];
}) {
	return (
		<div className="grid gap-layout-sm lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
			<PrimaryReadout {...primary} />
			<Card className="min-w-0 gap-0 p-0">
				{strips.map((strip) => (
					<ReadoutStrip key={strip.label} {...strip} />
				))}
			</Card>
		</div>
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
