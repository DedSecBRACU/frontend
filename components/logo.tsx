"use client";

import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

export function FaultLineMark({
	className,
	animated = false,
}: {
	className?: string;
	animated?: boolean;
}) {
	const reduce = useReducedMotion();
	const run = animated && !reduce;
	return (
		<svg
			viewBox="0 0 32 32"
			role="img"
			aria-label="FaultLine logo"
			className={cn("size-8 shrink-0", className)}
		>
			<defs>
				<linearGradient id="fl-bg" x1="0" y1="0" x2="1" y2="1">
					<stop offset="0" stopColor="#24324a" />
					<stop offset="1" stopColor="#111926" />
				</linearGradient>
				<linearGradient id="fl-line" x1="0" y1="0" x2="1" y2="0">
					<stop offset="0" stopColor="#3f7be0" />
					<stop offset="1" stopColor="#7fb0ff" />
				</linearGradient>
			</defs>
			<rect width="32" height="32" rx="8" fill="url(#fl-bg)" />
			<rect
				x="0.75"
				y="0.75"
				width="30.5"
				height="30.5"
				rx="7.25"
				fill="none"
				stroke="#3a4a66"
				strokeWidth="1.5"
			/>
			<path
				d="M4 18 H 9 L 12 10 L 16 24 L 19 15 H 22"
				fill="none"
				stroke="url(#fl-line)"
				strokeWidth="2.6"
				strokeLinecap="round"
				strokeLinejoin="round"
			/>
			{run && (
				<motion.path
					d="M4 18 H 9 L 12 10 L 16 24 L 19 15 H 22"
					fill="none"
					stroke="#ffffff"
					strokeWidth="2.6"
					strokeLinecap="round"
					strokeLinejoin="round"
					strokeDasharray="4 60"
					animate={{ strokeDashoffset: [0, -64] }}
					transition={{
						duration: 2.4,
						repeat: Number.POSITIVE_INFINITY,
						ease: "linear",
					}}
				/>
			)}
			<circle cx="25" cy="15" r="3.4" fill="#f5a524" />
			{run && (
				<motion.circle
					cx={25}
					cy={15}
					r={3.4}
					fill="none"
					stroke="#f5a524"
					strokeWidth="1.5"
					style={{ transformBox: "fill-box", transformOrigin: "center" }}
					animate={{ scale: [1, 2.1], opacity: [0.9, 0] }}
					transition={{
						duration: 1.6,
						repeat: Number.POSITIVE_INFINITY,
						ease: "easeOut",
					}}
				/>
			)}
		</svg>
	);
}
