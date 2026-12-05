"use client";

import { RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ErrorPage({
	reset,
}: {
	error: Error & { digest?: string };
	reset: () => void;
}) {
	return (
		<main className="flex min-h-svh items-center justify-center px-layout py-layout">
			<div className="flex max-w-md flex-col items-center gap-element text-center">
				<h1 className="text-2xl font-semibold tracking-tight">
					Something went wrong
				</h1>
				<p className="text-md leading-7 text-muted-foreground">
					The page could not be loaded. Try again.
				</p>
				<Button type="button" onClick={reset} className="mt-element">
					<RotateCcw />
					Try again
				</Button>
			</div>
		</main>
	);
}
