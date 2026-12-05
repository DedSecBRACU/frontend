"use client";

import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

const spin = { transformBox: "fill-box", transformOrigin: "center" } as const;

function loop(duration: number, delay = 0) {
	return {
		duration,
		delay,
		repeat: Number.POSITIVE_INFINITY,
		ease: "linear",
	} as const;
}

function useMotionOn() {
	return !useReducedMotion();
}

type SceneProps = { className?: string };

export function FactoryScene({ className }: SceneProps) {
	const on = useMotionOn();
	const smoke = [0, 1.2, 2.4, 3.6];
	const billets = [0, 1, 2, 3, 4, 5, 6];
	return (
		<svg
			viewBox="0 0 520 340"
			role="img"
			aria-label="Animated melt shop: furnace, conveyor and FaultLine gateway"
			className={cn("h-auto w-full", className)}
		>
			<rect x="0" y="292" width="520" height="2" className="fill-border" />

			{smoke.map((delay) => (
				<motion.circle
					key={`s1-${delay}`}
					cx={118}
					cy={70}
					r={10}
					className="fill-default"
					style={spin}
					animate={
						on
							? {
									y: [0, -64],
									x: [0, 32],
									scale: [0.8, 2.2],
									opacity: [0.9, 0],
								}
							: undefined
					}
					transition={loop(4.8, delay)}
				/>
			))}
			{smoke.map((delay) => (
				<motion.circle
					key={`s2-${delay}`}
					cx={178}
					cy={92}
					r={8}
					className="fill-default"
					style={spin}
					animate={
						on
							? {
									y: [0, -68],
									x: [0, 28],
									scale: [0.75, 2.2],
									opacity: [0.9, 0],
								}
							: undefined
					}
					transition={loop(5.4, delay + 0.6)}
				/>
			))}

			<rect
				x="104"
				y="70"
				width="28"
				height="90"
				rx="3"
				className="fill-chrome"
			/>
			<rect
				x="166"
				y="92"
				width="24"
				height="68"
				rx="3"
				className="fill-chrome"
			/>
			<rect
				x="60"
				y="150"
				width="200"
				height="142"
				rx="6"
				className="fill-chrome"
			/>
			{[0, 1, 2, 3].map((i) => (
				<rect
					key={`w-${i}`}
					x={80 + i * 44}
					y={170}
					width={26}
					height={20}
					rx={3}
					className="fill-accent/70"
				/>
			))}

			<rect
				x="96"
				y="214"
				width="88"
				height="66"
				rx="8"
				className="fill-surface-tertiary stroke-border"
				strokeWidth="2"
			/>
			<motion.ellipse
				cx={140}
				cy={234}
				rx={32}
				ry={9}
				className="fill-warning"
				style={spin}
				animate={
					on
						? { scaleX: [0.94, 1.06, 0.94], scaleY: [0.9, 1.1, 0.9] }
						: undefined
				}
				transition={{
					duration: 1.6,
					repeat: Number.POSITIVE_INFINITY,
					ease: "easeInOut",
				}}
			/>
			{[0, 1, 2].map((i) => (
				<motion.path
					key={`h-${i}`}
					d="M0 0 q 4 -6 0 -12 q -4 -6 0 -12"
					className="stroke-warning"
					strokeWidth="2"
					fill="none"
					strokeLinecap="round"
					initial={{ x: 124 + i * 16, y: 226 }}
					animate={on ? { y: [226, 196] } : undefined}
					transition={loop(1.8, i * 0.5)}
				/>
			))}

			<rect
				x="200"
				y="262"
				width="300"
				height="10"
				rx="5"
				className="fill-default"
			/>
			{[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
				<motion.g
					key={`r-${i}`}
					style={spin}
					animate={on ? { rotate: 360 } : undefined}
					transition={loop(1.2)}
				>
					<circle cx={214 + i * 38} cy={282} r={9.5} fill="transparent" />
					<circle
						cx={214 + i * 38}
						cy={282}
						r={9}
						className="fill-surface stroke-border"
						strokeWidth="2"
					/>
					<rect
						x={213 + i * 38}
						y={274}
						width={2}
						height={16}
						className="fill-muted"
					/>
				</motion.g>
			))}
			<svg
				x="200"
				y="230"
				width="300"
				height="34"
				overflow="hidden"
				aria-hidden="true"
			>
				<motion.g
					animate={on ? { x: [-60, 0] } : undefined}
					transition={loop(1.6)}
				>
					{billets.map((i) => (
						<rect
							key={`b-${i}`}
							x={i * 60}
							y={12}
							width={40}
							height={18}
							rx={3}
							className={i % 2 ? "fill-warning" : "fill-danger/80"}
						/>
					))}
				</motion.g>
			</svg>

			<path
				d="M184 226 H 300 V 120 H 360"
				className="stroke-accent"
				strokeWidth="2"
				fill="none"
				strokeDasharray="6 8"
			/>
			{[0, 0.9, 1.8].map((delay) => (
				<motion.circle
					key={`p-${delay}`}
					cx={184}
					cy={226}
					r={5}
					className="fill-accent"
					animate={
						on ? { x: [0, 116, 116, 176], y: [0, 0, -106, -106] } : undefined
					}
					transition={{ ...loop(2.7, delay), times: [0, 0.45, 0.85, 1] }}
				/>
			))}

			<rect
				x="360"
				y="64"
				width="140"
				height="104"
				rx="10"
				className="fill-surface stroke-border"
				strokeWidth="2"
			/>
			<rect
				x="360"
				y="64"
				width="140"
				height="24"
				rx="10"
				className="fill-chrome"
			/>
			<circle cx="374" cy="76" r="4" className="fill-success" />
			<text
				x="386"
				y="80"
				className="fill-chrome-foreground font-mono"
				fontSize="11"
			>
				FaultLine
			</text>
			<svg
				x="368"
				y="96"
				width="124"
				height="62"
				overflow="hidden"
				aria-hidden="true"
			>
				<motion.path
					d="M0 40 L 20 36 L 40 38 L 60 30 L 80 34 L 100 22 L 120 26 L 140 14 L 160 18 L 180 10 L 200 16 L 220 8 L 240 12"
					className="stroke-accent"
					strokeWidth="2.5"
					fill="none"
					strokeLinejoin="round"
					animate={on ? { x: [0, -120] } : undefined}
					transition={loop(6)}
				/>
				<line
					x1="0"
					x2="124"
					y1="20"
					y2="20"
					className="stroke-warning"
					strokeDasharray="4 4"
				/>
			</svg>
			<rect x="420" y="168" width="20" height="30" className="fill-default" />
			<rect
				x="396"
				y="198"
				width="68"
				height="8"
				rx="4"
				className="fill-default"
			/>
		</svg>
	);
}

export function CoolingLoopScene({ className }: SceneProps) {
	const on = useMotionOn();
	return (
		<svg
			viewBox="0 0 260 170"
			role="img"
			aria-label="Animated coil cooling loop with pump"
			className={cn("h-auto w-full", className)}
		>
			<rect
				x="20"
				y="24"
				width="220"
				height="122"
				rx="14"
				className="fill-surface-secondary"
			/>
			<path
				d="M70 50 H 200 V 120 H 70 Z"
				className="stroke-default"
				strokeWidth="10"
				fill="none"
				strokeLinejoin="round"
			/>
			<motion.path
				d="M70 50 H 200 V 120 H 70 Z"
				className="stroke-accent"
				strokeWidth="4"
				fill="none"
				strokeDasharray="10 12"
				strokeLinejoin="round"
				animate={on ? { strokeDashoffset: [0, -44] } : undefined}
				transition={loop(0.9)}
			/>
			<rect
				x="44"
				y="60"
				width="52"
				height="50"
				rx="6"
				className="fill-surface stroke-border"
				strokeWidth="2"
			/>
			{[0, 1, 2, 3].map((i) => (
				<rect
					key={`c-${i}`}
					x={40}
					y={66 + i * 11}
					width={60}
					height={4}
					rx={2}
					className="fill-warning"
				/>
			))}
			<motion.rect
				x={54}
				y={74}
				width={32}
				height={28}
				rx={4}
				className="fill-danger/70"
				style={{ transformBox: "fill-box", transformOrigin: "bottom" }}
				animate={on ? { scaleY: [0.88, 1, 0.88] } : undefined}
				transition={{
					duration: 1.4,
					repeat: Number.POSITIVE_INFINITY,
					ease: "easeInOut",
				}}
			/>
			<circle
				cx="200"
				cy="85"
				r="20"
				className="fill-surface stroke-border"
				strokeWidth="2"
			/>
			<motion.g
				style={spin}
				animate={on ? { rotate: 360 } : undefined}
				transition={loop(1)}
			>
				<circle cx="200" cy="85" r="18" fill="transparent" />
				{[0, 60, 120, 180, 240, 300].map((deg) => (
					<rect
						key={`v-${deg}`}
						x={198}
						y={68}
						width={4}
						height={17}
						rx={2}
						className="fill-accent"
						transform={`rotate(${deg} 200 85)`}
					/>
				))}
			</motion.g>
			<circle cx="200" cy="85" r="4" className="fill-chrome" />
			<text x="209" y="114" className="fill-foreground font-mono" fontSize="9">
				P-201
			</text>
		</svg>
	);
}

const streams = [
	{ y: 20, c: "fill-danger", d: 0 },
	{ y: 44, c: "fill-warning", d: 0.3 },
	{ y: 68, c: "fill-danger", d: 0.6 },
	{ y: 92, c: "fill-warning", d: 0.15 },
	{ y: 116, c: "fill-danger", d: 0.45 },
	{ y: 140, c: "fill-warning", d: 0.75 },
	{ y: 32, c: "fill-danger", d: 0.9 },
	{ y: 128, c: "fill-danger", d: 1.05 },
];

export function AlarmFunnelScene({ className }: SceneProps) {
	const on = useMotionOn();
	return (
		<svg
			viewBox="0 0 260 170"
			role="img"
			aria-label="Alarms streaming into one root cause"
			className={cn("h-auto w-full", className)}
		>
			<path
				d="M120 10 L 196 74 V 96 L 120 160"
				className="fill-surface-secondary stroke-border"
				strokeWidth="2"
			/>
			{streams.map((s) => (
				<motion.circle
					key={`a-${s.y}-${s.d}`}
					cx={8}
					cy={s.y}
					r={6}
					className={s.c}
					style={spin}
					animate={
						on
							? { x: [0, 112, 188], y: [0, 0, 85 - s.y], scale: [1, 1, 0.5] }
							: undefined
					}
					transition={{ ...loop(2.4, s.d), times: [0, 0.5, 1] }}
				/>
			))}
			<motion.circle
				cx={226}
				cy={85}
				r={18}
				className="fill-none stroke-warning"
				strokeWidth="3"
				style={spin}
				animate={on ? { scale: [0.9, 1.7], opacity: [1, 0] } : undefined}
				transition={loop(1.6)}
			/>
			<circle cx="226" cy="85" r="16" className="fill-warning" />
			<text
				x="226"
				y="89"
				textAnchor="middle"
				className="fill-foreground font-mono"
				fontSize="11"
				fontWeight="600"
			>
				1
			</text>
		</svg>
	);
}

export function CopilotScene({ className }: SceneProps) {
	const on = useMotionOn();
	const bubbles = [
		{ x: 96, w: 120, c: "fill-accent", y: 0 },
		{ x: 40, w: 150, c: "fill-surface", y: 34 },
		{ x: 110, w: 106, c: "fill-accent", y: 68 },
		{ x: 40, w: 136, c: "fill-surface", y: 102 },
	];
	return (
		<svg
			viewBox="0 0 260 170"
			role="img"
			aria-label="Animated copilot conversation"
			className={cn("h-auto w-full", className)}
		>
			<rect
				x="24"
				y="8"
				width="212"
				height="154"
				rx="16"
				className="fill-surface-secondary stroke-border"
				strokeWidth="2"
			/>
			<svg
				x="24"
				y="20"
				width="212"
				height="104"
				overflow="hidden"
				aria-hidden="true"
			>
				<motion.g
					animate={on ? { y: [0, -136] } : undefined}
					transition={loop(7)}
				>
					{[0, 136].map((offset) =>
						bubbles.map((b) => (
							<g key={`${offset}-${b.y}`}>
								<rect
									x={b.x - 24}
									y={b.y + offset + 6}
									width={b.w}
									height={24}
									rx={12}
									className={cn(b.c, b.c === "fill-surface" && "stroke-border")}
									strokeWidth="1.5"
								/>
								<rect
									x={b.x - 12}
									y={b.y + offset + 16}
									width={b.w * 0.55}
									height={4}
									rx={2}
									className={
										b.c === "fill-accent"
											? "fill-accent-foreground/80"
											: "fill-muted/50"
									}
								/>
							</g>
						)),
					)}
				</motion.g>
			</svg>
			<rect
				x="40"
				y="130"
				width="148"
				height="22"
				rx="11"
				className="fill-surface stroke-border"
				strokeWidth="1.5"
			/>
			{[0, 1, 2].map((i) => (
				<motion.circle
					key={`t-${i}`}
					cx={58 + i * 12}
					cy={141}
					r={3.5}
					className="fill-muted"
					animate={on ? { y: [0, -6, 0] } : undefined}
					transition={{
						duration: 0.9,
						delay: i * 0.15,
						repeat: Number.POSITIVE_INFINITY,
						ease: "easeInOut",
					}}
				/>
			))}
			<circle cx="208" cy="141" r="13" className="fill-accent" />
			<motion.path
				d="M202 141 L 214 141 M 209 136 L 214 141 L 209 146"
				className="stroke-accent-foreground"
				strokeWidth="2"
				fill="none"
				strokeLinecap="round"
				animate={on ? { x: [-2, 2, -2] } : undefined}
				transition={{
					duration: 1.2,
					repeat: Number.POSITIVE_INFINITY,
					ease: "easeInOut",
				}}
			/>
		</svg>
	);
}

export function SavingsScene({ className }: SceneProps) {
	const on = useMotionOn();
	const bars = [
		{ x: 44, h: [40, 70, 40] },
		{ x: 84, h: [60, 90, 60] },
		{ x: 124, h: [80, 110, 80] },
		{ x: 164, h: [96, 126, 96] },
	];
	const path =
		"M 40 130 L 80 119 L 110 100 L 140 80 L 170 57 L 200 40 L 222 30";
	return (
		<svg
			viewBox="0 0 260 170"
			role="img"
			aria-label="Animated savings chart"
			className={cn("h-auto w-full", className)}
		>
			<rect
				x="20"
				y="10"
				width="220"
				height="150"
				rx="14"
				className="fill-surface-secondary"
			/>
			<line
				x1="34"
				x2="230"
				y1="146"
				y2="146"
				className="stroke-border"
				strokeWidth="2"
			/>
			{bars.map((bar, i) => (
				<motion.rect
					key={`bar-${bar.x}`}
					x={bar.x}
					width={26}
					rx={5}
					className={i === bars.length - 1 ? "fill-success" : "fill-accent/70"}
					y={146 - bar.h[1]}
					height={bar.h[1]}
					style={{ transformBox: "fill-box", transformOrigin: "bottom" }}
					initial={{ scaleY: bar.h[0] / bar.h[1] }}
					animate={on ? { scaleY: bar.h.map((h) => h / bar.h[1]) } : undefined}
					transition={{
						duration: 3,
						delay: i * 0.25,
						repeat: Number.POSITIVE_INFINITY,
						ease: "easeInOut",
					}}
				/>
			))}
			<path
				d={path}
				className="stroke-success"
				strokeWidth="3"
				fill="none"
				strokeLinecap="round"
			/>
			<motion.circle
				r={7}
				className="fill-success stroke-surface"
				strokeWidth="3"
				cx={40}
				cy={130}
				animate={
					on
						? {
								x: [0, 40, 70, 100, 130, 160, 182],
								y: [0, -11, -30, -50, -73, -90, -100],
							}
						: undefined
				}
				transition={{
					duration: 3.2,
					repeat: Number.POSITIVE_INFINITY,
					ease: "easeInOut",
					repeatType: "reverse",
				}}
			/>
		</svg>
	);
}

export function EnergyScene({ className }: SceneProps) {
	const on = useMotionOn();
	return (
		<svg
			viewBox="0 0 260 170"
			role="img"
			aria-label="Animated energy flow from turbine to factory"
			className={cn("h-auto w-full", className)}
		>
			<rect x="0" y="150" width="260" height="2" className="fill-border" />
			<rect x="56" y="62" width="6" height="88" className="fill-muted/60" />
			<motion.g
				style={spin}
				animate={on ? { rotate: 360 } : undefined}
				transition={loop(4)}
			>
				<circle cx="59" cy="60" r="47" fill="transparent" />
				{[0, 120, 240].map((deg) => (
					<path
						key={`blade-${deg}`}
						d="M59 60 C 52 40, 56 22, 59 14 C 62 22, 66 40, 59 60"
						className="fill-accent"
						transform={`rotate(${deg} 59 60)`}
					/>
				))}
			</motion.g>
			<circle cx="59" cy="60" r="5" className="fill-chrome" />
			<path
				d="M62 120 H 170"
				className="stroke-default"
				strokeWidth="6"
				strokeLinecap="round"
			/>
			{[0, 0.5, 1].map((delay) => (
				<motion.rect
					key={`e-${delay}`}
					y={117}
					width={14}
					height={6}
					rx={3}
					className="fill-warning"
					initial={{ x: 62 }}
					animate={on ? { x: [62, 160] } : undefined}
					transition={loop(1.5, delay)}
				/>
			))}
			<rect
				x="170"
				y="88"
				width="70"
				height="62"
				rx="4"
				className="fill-chrome"
			/>
			<path
				d="M170 88 L 188 74 V 88 L 206 74 V 88 L 224 74 V 88"
				className="fill-chrome"
			/>
			{[0, 1, 2].map((i) => (
				<rect
					key={`fw-${i}`}
					x={180 + i * 20}
					y={104}
					width={12}
					height={12}
					rx={2}
					className="fill-warning/80"
				/>
			))}
			<rect
				x="196"
				y="128"
				width="18"
				height="22"
				rx="2"
				className="fill-surface-tertiary"
			/>
		</svg>
	);
}

export function TapInMini({ className }: SceneProps) {
	const on = useMotionOn();
	return (
		<svg
			viewBox="0 0 220 84"
			role="img"
			aria-label="PLC tags flowing to the edge gateway"
			className={cn("h-auto w-full", className)}
		>
			<rect
				x="6"
				y="18"
				width="58"
				height="48"
				rx="8"
				className="fill-chrome"
			/>
			{[0, 1, 2].map((i) => (
				<rect
					key={`plc-${i}`}
					x={14}
					y={28 + i * 10}
					width={14}
					height={5}
					rx={2}
					className={i === 1 ? "fill-warning" : "fill-success"}
				/>
			))}
			<text
				x="34"
				y="60"
				className="fill-chrome-foreground font-mono"
				fontSize="9"
			>
				PLC
			</text>
			<line
				x1="64"
				x2="156"
				y1="42"
				y2="42"
				className="stroke-border"
				strokeWidth="3"
				strokeDasharray="5 6"
			/>
			{[0, 0.6, 1.2].map((delay) => (
				<motion.rect
					key={`pk-${delay}`}
					x={64}
					y={38}
					width={12}
					height={8}
					rx={2}
					className="fill-accent"
					animate={on ? { x: [0, 80] } : undefined}
					transition={loop(1.8, delay)}
				/>
			))}
			<rect
				x="156"
				y="14"
				width="58"
				height="56"
				rx="10"
				className="fill-surface stroke-accent"
				strokeWidth="2"
			/>
			<motion.circle
				cx={185}
				cy={36}
				r={7}
				className="fill-none stroke-accent"
				strokeWidth="2"
				style={spin}
				animate={on ? { scale: [0.8, 1.6], opacity: [1, 0] } : undefined}
				transition={loop(1.6)}
			/>
			<circle cx="185" cy="36" r="5" className="fill-accent" />
			<text
				x="185"
				y="60"
				textAnchor="middle"
				className="fill-foreground font-mono"
				fontSize="9"
			>
				EDGE
			</text>
		</svg>
	);
}

export function BaselineMini({ className }: SceneProps) {
	const on = useMotionOn();
	return (
		<svg
			viewBox="0 0 220 84"
			role="img"
			aria-label="Live signal scored against the learned normal band"
			className={cn("h-auto w-full", className)}
		>
			<rect
				x="4"
				y="4"
				width="212"
				height="76"
				rx="10"
				className="fill-surface-secondary"
			/>
			<rect x="4" y="30" width="212" height="24" className="fill-success/15" />
			<line
				x1="4"
				x2="216"
				y1="30"
				y2="30"
				className="stroke-success/60"
				strokeDasharray="4 4"
			/>
			<line
				x1="4"
				x2="216"
				y1="54"
				y2="54"
				className="stroke-success/60"
				strokeDasharray="4 4"
			/>
			<svg
				x="4"
				y="4"
				width="212"
				height="76"
				overflow="hidden"
				aria-hidden="true"
			>
				<motion.path
					d="M0 38 Q 13 30 26 38 T 52 38 T 78 38 T 104 38 T 130 38 T 156 38 T 182 38 T 208 38 T 234 38 T 260 38 T 286 38 T 312 38 T 338 38 T 364 38 T 390 38 T 416 38"
					className="stroke-accent"
					strokeWidth="2.5"
					fill="none"
					animate={on ? { x: [0, -52] } : undefined}
					transition={loop(1.6)}
				/>
			</svg>
			<motion.circle
				cx={176}
				cy={42}
				r={5}
				className="fill-warning stroke-surface"
				strokeWidth="2"
				animate={on ? { y: [0, -24, 0] } : undefined}
				transition={{
					duration: 3,
					repeat: Number.POSITIVE_INFINITY,
					ease: "easeInOut",
				}}
			/>
		</svg>
	);
}

export function AlertMini({ className }: SceneProps) {
	const on = useMotionOn();
	return (
		<svg
			viewBox="0 0 220 84"
			role="img"
			aria-label="Ranked risk alert sent to the shift engineer"
			className={cn("h-auto w-full", className)}
		>
			<rect
				x="6"
				y="10"
				width="120"
				height="64"
				rx="10"
				className="fill-surface-secondary stroke-border"
				strokeWidth="1.5"
			/>
			{[
				{ w: 96, c: "fill-danger" },
				{ w: 70, c: "fill-warning" },
				{ w: 40, c: "fill-success" },
			].map((row, i) => (
				<g key={`rk-${row.w}`}>
					<rect
						x={16}
						y={20 + i * 17}
						width={100}
						height={8}
						rx={4}
						className="fill-default"
					/>
					<motion.rect
						x={16}
						y={20 + i * 17}
						width={row.w}
						height={8}
						rx={4}
						className={row.c}
						style={{ transformBox: "fill-box", transformOrigin: "left" }}
						animate={on ? { scaleX: [0.85, 1, 0.85] } : undefined}
						transition={{
							duration: 2.4,
							delay: i * 0.3,
							repeat: Number.POSITIVE_INFINITY,
							ease: "easeInOut",
						}}
					/>
				</g>
			))}
			<rect
				x="150"
				y="6"
				width="56"
				height="74"
				rx="10"
				className="fill-chrome"
			/>
			<rect
				x="156"
				y="16"
				width="44"
				height="52"
				rx="4"
				className="fill-surface"
			/>
			<svg
				x="156"
				y="16"
				width="44"
				height="52"
				overflow="hidden"
				aria-hidden="true"
			>
				<motion.g
					animate={on ? { y: [52, -40] } : undefined}
					transition={loop(3.2)}
				>
					<rect
						x="4"
						y="0"
						width="36"
						height="16"
						rx="5"
						className="fill-warning"
					/>
					<rect
						x="8"
						y="5"
						width="22"
						height="3"
						rx="1.5"
						className="fill-chrome"
					/>
					<rect
						x="8"
						y="10"
						width="14"
						height="3"
						rx="1.5"
						className="fill-chrome/60"
					/>
				</motion.g>
			</svg>
		</svg>
	);
}
