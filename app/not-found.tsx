import { buttonVariants, Card } from "@heroui/react";
import Link from "next/link";
import { CoolingLoopScene } from "@/components/scenes";

export const metadata = {
	title: "Page Not Found",
};

export default function NotFound() {
	return (
		<main className="flex min-h-[70svh] items-center justify-center px-layout py-layout">
			<Card className="w-full max-w-md items-center gap-layout-sm px-6 py-8 text-center">
				<CoolingLoopScene className="w-56" />
				<Card.Title className="text-2xl font-semibold">
					Page Not Found
				</Card.Title>
				<Card.Description className="text-md">
					This page is not available. It may have moved.
				</Card.Description>
				<Link href="/" className={buttonVariants()}>
					Back to Home
				</Link>
			</Card>
		</main>
	);
}
