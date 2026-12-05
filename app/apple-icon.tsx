import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
	return new ImageResponse(
		<div
			style={{
				width: "100%",
				height: "100%",
				display: "flex",
				alignItems: "center",
				justifyContent: "center",
				background: "linear-gradient(135deg, #24324a, #111926)",
			}}
		>
			<svg width="150" height="150" viewBox="0 0 32 32" aria-hidden="true">
				<path
					d="M4 18H9L12 10L16 24L19 15H22"
					fill="none"
					stroke="#6fa2f7"
					strokeWidth="2.6"
					strokeLinecap="round"
					strokeLinejoin="round"
				/>
				<circle cx="25" cy="15" r="3.4" fill="#f5a524" />
			</svg>
		</div>,
		size,
	);
}
