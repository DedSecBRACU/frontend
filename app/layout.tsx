import type { Metadata } from "next";
import {
	Geist_Mono,
	Inter,
	Inter_Tight,
	Noto_Sans_Bengali,
} from "next/font/google";

import "./globals.css";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { cn } from "@/lib/utils";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

const interTight = Inter_Tight({
	subsets: ["latin"],
	weight: ["500", "600"],
	variable: "--font-inter-tight",
});

const fontMono = Geist_Mono({
	subsets: ["latin"],
	variable: "--font-geist-mono",
});

const fontBengali = Noto_Sans_Bengali({
	subsets: ["bengali"],
	variable: "--font-bengali",
});

const description =
	"FaultLine is an industry telemetry copilot for the SCADA your factory already runs. It predicts machine failures before static alarms trip and explains the root cause in Bangla and English.";

export const metadata: Metadata = {
	title: {
		default: "FaultLine · Industry Telemetry Copilot",
		template: "%s · FaultLine",
	},
	description,
	applicationName: "FaultLine",
	openGraph: {
		type: "website",
		siteName: "FaultLine",
		title: "FaultLine · Industry Telemetry Copilot",
		description,
	},
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html
			lang="en"
			className={cn(
				"antialiased",
				fontMono.variable,
				inter.variable,
				interTight.variable,
				fontBengali.variable,
				"font-sans",
			)}
		>
			<body className="flex min-h-svh flex-col bg-background text-foreground">
				<>
					<SiteHeader />
					<div className="flex-1">{children}</div>
					<SiteFooter />
				</>
			</body>
		</html>
	);
}
