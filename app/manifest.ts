import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
	return {
		name: "FaultLine",
		short_name: "FaultLine",
		description:
			"Industry Telemetry Copilot: early failure warnings and Bangla root-cause guidance for the SCADA a plant already runs.",
		start_url: "/",
		display: "standalone",
		background_color: "#e9edf1",
		theme_color: "#1c2533",
		icons: [
			{
				src: "/icon.svg",
				sizes: "any",
				type: "image/svg+xml",
			},
			{
				src: "/apple-icon",
				sizes: "180x180",
				type: "image/png",
			},
		],
	};
}
