import { Card } from "@heroui/react";
import type { ReactNode } from "react";

type PageIntroProps = {
	context: string;
	title: string;
	scene?: ReactNode;
	children?: ReactNode;
};

export function PageIntro({ context, title, scene, children }: PageIntroProps) {
	return (
		<Card className="flex-row items-stretch gap-0 overflow-hidden p-0">
			<div className="flex min-w-0 flex-1 flex-col gap-element px-4 py-3.5">
				<h1 className="text-2xl tracking-tight text-balance sm:text-3xl">
					{title}
				</h1>
				<p className="text-md font-medium">{context}</p>
				{children && (
					<div className="max-w-3xl text-md leading-6 text-muted">
						{children}
					</div>
				)}
			</div>
			{scene && (
				<div className="hidden w-60 shrink-0 items-center border-l border-border bg-surface-secondary px-4 md:flex lg:w-72">
					{scene}
				</div>
			)}
		</Card>
	);
}
