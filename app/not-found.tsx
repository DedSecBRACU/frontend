import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";

export const metadata = {
	title: "Page not found",
};

export default function NotFound() {
	return (
		<main className="flex min-h-svh items-center justify-center px-layout py-layout">
			<Card className="w-full max-w-md text-center">
				<CardHeader>
					<CardTitle>Page not found</CardTitle>
					<CardDescription>
						This page is not available. It may have moved.
					</CardDescription>
				</CardHeader>
				<CardContent>
					<Button render={<Link href="/" />} nativeButton={false}>
						Back to home
					</Button>
				</CardContent>
			</Card>
		</main>
	);
}
