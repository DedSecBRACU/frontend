import { Card } from "@heroui/react";
import type { ReactNode } from "react";

type PageIntroProps = {
	eyebrow: string;
	title: string;
	scene?: ReactNode;
	children?: ReactNode;
};

export function PageIntro({ eyebrow, title, scene, children }: PageIntroProps) {
	return (
		<Card className="flex-row items-center gap-layout overflow-hidden px-6 py-5">
			<div className="flex min-w-0 flex-1 flex-col gap-1">
				<p className="font-mono text-sm text-muted">{eyebrow}</p>
				<h1 className="text-2xl font-bold tracking-tight text-balance sm:text-3xl">
					{title}
				</h1>
				{children && (
					<div className="max-w-3xl text-md leading-7 text-muted">
						{children}
					</div>
				)}
			</div>
			{scene && (
				<div className="hidden w-52 shrink-0 md:block lg:w-60">{scene}</div>
			)}
		</Card>
	);
}
