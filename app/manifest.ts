import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
	return {
		name: "Faultline",
		short_name: "Faultline",
		description:
			"AI sidecar for legacy SCADA: early failure warnings and Bangla root-cause guidance.",
		start_url: "/",
		display: "standalone",
		background_color: "#1f2326",
		theme_color: "#0f766e",
		icons: [
			{
				src: "/icon.svg",
				sizes: "any",
				type: "image/svg+xml",
			},
		],
	};
}
