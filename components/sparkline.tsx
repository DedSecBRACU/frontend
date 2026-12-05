import { cn } from "@/lib/utils";

type SparklineProps = {
	values: number[];
	min: number;
	max: number;
	threshold?: number;
	className?: string;
	strokeClassName?: string;
	label: string;
};

const WIDTH = 240;
const HEIGHT = 56;

export function Sparkline({
	values,
	min,
	max,
	threshold,
	className,
	strokeClassName = "stroke-primary",
	label,
}: SparklineProps) {
	const range = max - min || 1;
	const y = (value: number) =>
		HEIGHT - ((Math.min(max, Math.max(min, value)) - min) / range) * HEIGHT;
	const step = values.length > 1 ? WIDTH / (values.length - 1) : WIDTH;
	const points = values
		.map((value, i) => `${(i * step).toFixed(1)},${y(value).toFixed(1)}`)
		.join(" ");

	return (
		<svg
			viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
			preserveAspectRatio="none"
			role="img"
			aria-label={label}
			className={cn("h-14 w-full overflow-visible", className)}
		>
			{threshold !== undefined && (
				<line
					x1={0}
					x2={WIDTH}
					y1={y(threshold)}
					y2={y(threshold)}
					className="stroke-destructive/70"
					strokeDasharray="4 4"
					strokeWidth={1}
					vectorEffect="non-scaling-stroke"
				/>
			)}
			<polyline
				points={points}
				fill="none"
				className={strokeClassName}
				strokeWidth={2}
				strokeLinejoin="round"
				strokeLinecap="round"
				vectorEffect="non-scaling-stroke"
			/>
		</svg>
	);
}
