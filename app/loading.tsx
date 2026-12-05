import { Loader2 } from "lucide-react";

export default function Loading() {
	return (
		<main className="flex min-h-svh items-center justify-center px-layout py-layout">
			<div className="flex items-center gap-element text-muted-foreground">
				<Loader2 className="size-5 animate-spin" />
				<span className="text-md">Loading</span>
			</div>
		</main>
	);
}
