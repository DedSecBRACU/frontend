"use client";

export default function GlobalError({
	reset,
}: {
	error: Error & { digest?: string };
	reset: () => void;
}) {
	return (
		<html lang="en">
			<body
				style={{
					alignItems: "center",
					background: "#ffffff",
					color: "#0b0d0f",
					display: "flex",
					fontFamily: "system-ui, sans-serif",
					justifyContent: "center",
					margin: 0,
					minHeight: "100vh",
					padding: "1.5rem",
				}}
			>
				<main style={{ maxWidth: "28rem", textAlign: "center" }}>
					<h1 style={{ fontSize: "1.5rem", margin: "0 0 0.5rem" }}>
						Something Went Wrong
					</h1>
					<p style={{ color: "#59636c", margin: "0 0 1.5rem" }}>
						The application could not be loaded. Try again.
					</p>
					<button
						type="button"
						onClick={reset}
						style={{
							background: "#16191c",
							border: 0,
							borderRadius: "6px",
							color: "#ffffff",
							cursor: "pointer",
							font: "inherit",
							padding: "0.5rem 1rem",
						}}
					>
						Try Again
					</button>
				</main>
			</body>
		</html>
	);
}
