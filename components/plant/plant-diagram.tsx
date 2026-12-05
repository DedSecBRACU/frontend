import type { RiskLevel, Sample } from "@/lib/demo-data";
import { cn } from "@/lib/utils";

type PlantDiagramProps = {
	sample: Sample;
	level: RiskLevel;
	aiView: boolean;
	legacyTripped: boolean;
};

const levelStroke: Record<RiskLevel, string> = {
	normal: "stroke-emerald-500",
	degrading: "stroke-amber-500",
	fault: "stroke-red-500",
};

const levelFill: Record<RiskLevel, string> = {
	normal: "fill-emerald-500/15",
	degrading: "fill-amber-500/20",
	fault: "fill-red-500/25",
};

export function PlantDiagram({
	sample,
	level,
	aiView,
	legacyTripped,
}: PlantDiagramProps) {
	const flowSeconds = Math.max(0.4, 42 / sample.waterFlow - 0.4).toFixed(2);
	const pumpLevel: RiskLevel = aiView
		? level
		: legacyTripped
			? "fault"
			: "normal";

	return (
		<svg
			viewBox="0 0 640 350"
			role="img"
			aria-label="Process diagram of induction furnace IF-2 with its coil cooling water loop"
			className="h-auto w-full font-mono"
		>
			<g className="fill-muted/60 stroke-border" strokeWidth={1.5}>
				<rect x={20} y={40} width={110} height={70} rx={8} />
				<rect x={180} y={40} width={120} height={70} rx={8} />
				<rect x={490} y={170} width={120} height={80} rx={8} />
			</g>

			<g className="fill-foreground text-[12px]">
				<text x={75} y={70} textAnchor="middle" fontWeight={600}>
					TR-1
				</text>
				<text
					x={75}
					y={90}
					textAnchor="middle"
					className="fill-muted-foreground"
				>
					11 kV
				</text>
				<text x={240} y={70} textAnchor="middle" fontWeight={600}>
					Inverter
				</text>
				<text
					x={240}
					y={90}
					textAnchor="middle"
					className="fill-muted-foreground"
				>
					{Math.round(sample.power)} kW
				</text>
				<text x={550} y={200} textAnchor="middle" fontWeight={600}>
					HX-201
				</text>
				<text
					x={550}
					y={220}
					textAnchor="middle"
					className="fill-muted-foreground"
				>
					Cooling tower
				</text>
			</g>

			<g className="stroke-amber-500" strokeWidth={3} fill="none">
				<line x1={130} y1={75} x2={180} y2={75} />
				<line x1={300} y1={75} x2={360} y2={75} />
				<line x1={360} y1={75} x2={360} y2={110} />
			</g>

			<g>
				<path
					d="M320 110 L320 230 Q320 250 340 250 L380 250 Q400 250 400 230 L400 110"
					className="fill-orange-500/20 stroke-foreground/70"
					strokeWidth={2}
				/>
				<rect
					x={326}
					y={170}
					width={68}
					height={74}
					className="fill-orange-500/70"
					rx={6}
				/>
				{[130, 150, 170, 190, 210, 230].map((y) => (
					<line
						key={y}
						x1={312}
						x2={408}
						y1={y}
						y2={y}
						className="stroke-amber-500"
						strokeWidth={3}
						strokeLinecap="round"
					/>
				))}
				<text
					x={360}
					y={280}
					textAnchor="middle"
					fontWeight={600}
					className="fill-foreground text-[12px]"
				>
					IF-2 · 15 t furnace
				</text>
				<text
					x={360}
					y={298}
					textAnchor="middle"
					className="fill-muted-foreground text-[12px]"
				>
					{Math.round(sample.coilCurrent)} A coil
				</text>
			</g>

			<g fill="none" strokeWidth={4} strokeLinecap="round">
				<path
					d="M408 140 L470 140 L470 190 L490 190"
					className="stroke-sky-500/30"
				/>
				<path
					d="M490 230 L470 230 L470 315 L455 315"
					className="stroke-sky-500/30"
				/>
				<path
					d="M425 315 L250 315 L250 220 L312 220"
					className="stroke-sky-500/30"
				/>
				<path
					d="M408 140 L470 140 L470 190 L490 190"
					className="flow-line stroke-sky-400"
					style={{ animationDuration: `${flowSeconds}s` }}
				/>
				<path
					d="M490 230 L470 230 L470 315 L455 315"
					className="flow-line stroke-sky-400"
					style={{ animationDuration: `${flowSeconds}s` }}
				/>
				<path
					d="M425 315 L250 315 L250 220 L312 220"
					className="flow-line stroke-sky-400"
					style={{ animationDuration: `${flowSeconds}s` }}
				/>
			</g>

			<g>
				<circle
					cx={440}
					cy={315}
					r={16}
					className={cn(levelFill[pumpLevel], levelStroke[pumpLevel])}
					strokeWidth={2.5}
				/>
				<path d="M432 307 L452 315 L432 323 Z" className="fill-foreground/70" />
				<text
					x={440}
					y={346}
					textAnchor="middle"
					fontWeight={600}
					className="fill-foreground text-[12px]"
				>
					P-201
				</text>
			</g>

			<g className="text-[11px]">
				<rect
					x={420}
					y={100}
					width={110}
					height={28}
					rx={6}
					className="fill-background stroke-border"
				/>
				<text x={475} y={118} textAnchor="middle" className="fill-foreground">
					TT-202 {sample.waterTemp.toFixed(1)} °C
				</text>
				<rect
					x={150}
					y={240}
					width={96}
					height={28}
					rx={6}
					className="fill-background stroke-border"
				/>
				<text x={198} y={258} textAnchor="middle" className="fill-foreground">
					FT-201 {sample.waterFlow.toFixed(1)}
				</text>
				<rect
					x={500}
					y={293}
					width={110}
					height={28}
					rx={6}
					className="fill-background stroke-border"
				/>
				<text x={555} y={311} textAnchor="middle" className="fill-foreground">
					VT-201 {sample.pumpVibration.toFixed(2)}
				</text>
			</g>
		</svg>
	);
}
