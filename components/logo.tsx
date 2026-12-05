"use client";

import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

const PULSE = "M4 18 H 9 L 12 10 L 16 24 L 19 15 H 22";
const fillBox = {
	transformBox: "fill-box",
	transformOrigin: "center",
} as const;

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
			<rect width="32" height="32" rx="8" fill="#16191c" />
			<path
				d={PULSE}
				fill="none"
				stroke="#ffffff"
				strokeWidth="2.6"
				strokeLinecap="round"
				strokeLinejoin="round"
			/>
			{run && (
				<motion.path
					d={PULSE}
					fill="none"
					stroke="#e8251a"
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
			<circle cx="25" cy="15" r="3.4" fill="#e8251a" />
			{run && (
				<motion.circle
					cx={25}
					cy={15}
					r={3.4}
					fill="none"
					stroke="#e8251a"
					strokeWidth="1.5"
					style={fillBox}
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
