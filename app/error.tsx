"use client";

import { Button, Card } from "@heroui/react";
import { RotateCcw } from "lucide-react";
import { CoolingLoopScene } from "@/components/scenes";

export default function ErrorPage({
	reset,
}: {
	error: Error & { digest?: string };
	reset: () => void;
}) {
	return (
		<main className="flex min-h-[70svh] items-center justify-center px-layout py-layout">
			<Card className="w-full max-w-md items-center gap-layout-sm px-6 py-8 text-center">
				<CoolingLoopScene className="w-56" />
				<Card.Title className="text-2xl font-semibold">
					Something Went Wrong
				</Card.Title>
				<Card.Description className="text-md">
					The page could not be loaded. Try again.
				</Card.Description>
				<Button onPress={reset}>
					<RotateCcw className="size-4" />
					Try Again
				</Button>
			</Card>
		</main>
	);
}
