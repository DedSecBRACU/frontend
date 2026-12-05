import type { ReactNode } from "react";

type PageIntroProps = {
	eyebrow: string;
	title: string;
	children?: ReactNode;
};

export function PageIntro({ eyebrow, title, children }: PageIntroProps) {
	return (
		<div className="flex flex-col gap-element">
			<p className="text-md font-medium text-primary">{eyebrow}</p>
			<h1 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
				{title}
			</h1>
			{children && (
				<div className="max-w-3xl text-md leading-7 text-muted-foreground">
					{children}
				</div>
			)}
		</div>
	);
}
