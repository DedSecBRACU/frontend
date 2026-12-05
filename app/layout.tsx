import type { Metadata } from "next";
import { Geist_Mono, Inter, Noto_Sans_Bengali } from "next/font/google";

import "./globals.css";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { ThemeProvider } from "@/components/theme-provider";
import { cn } from "@/lib/utils";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

const fontMono = Geist_Mono({
	subsets: ["latin"],
	variable: "--font-mono",
});

const fontBengali = Noto_Sans_Bengali({
	subsets: ["bengali"],
	variable: "--font-bengali",
});

const description =
	"Faultline is an AI sidecar for the SCADA your factory already runs. It predicts machine failures before static alarms trip and explains the root cause in Bangla and English.";

export const metadata: Metadata = {
	title: {
		default: "Faultline · AI sidecar for legacy SCADA",
		template: "%s · Faultline",
	},
	description,
	applicationName: "Faultline",
	openGraph: {
		type: "website",
		siteName: "Faultline",
		title: "Faultline · AI sidecar for legacy SCADA",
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
			suppressHydrationWarning
			className={cn(
				"antialiased",
				fontMono.variable,
				inter.variable,
				fontBengali.variable,
				"font-sans",
			)}
		>
			<body className="flex min-h-svh flex-col bg-background text-foreground">
				<ThemeProvider defaultTheme="dark">
					<SiteHeader />
					<div className="flex-1">{children}</div>
					<SiteFooter />
				</ThemeProvider>
			</body>
		</html>
	);
}
