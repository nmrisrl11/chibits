import { SiteHeader } from "@/components/site-header";
import { ThemeProvider } from "next-themes";
import { title, isPublic } from "@/lib/site";
import brand from "@/lib/brand.json";
import localFont from "next/font/local";
import "./globals.css";

const GeistSans = localFont({
	src: "../../../../node_modules/@fontsource-variable/geist/files/geist-latin-wght-normal.woff2",
	weight: "100 900",
	display: "swap",
	variable: "--font-geist-sans",
});

const GeistMono = localFont({
	src: "../../../../node_modules/@fontsource-variable/geist-mono/files/geist-mono-latin-wght-normal.woff2",
	weight: "100 900",
	display: "swap",
	preload: false,
	adjustFontFallback: false,
	variable: "--font-geist-mono",
});

export const metadata = {
	robots: { index: isPublic, follow: isPublic },
	authors: [{ name: brand.author }],
	publisher: brand.author,
	keywords: brand.keywords,
	applicationName: brand.name,
	metadataBase: new URL(brand.url),

	twitter: { card: "summary_large_image" },
	title,
	description: brand.description,
};

export default function Layout({ children }: { children: React.ReactNode }) {
	return (
		<html
			suppressHydrationWarning
			data-scroll-behavior="smooth"
			lang={brand.language}
			className={GeistSans.variable + " " + GeistMono.variable}
		>
			<body className="font-sans antialiased">
				<ThemeProvider
					attribute="class"
					defaultTheme="system"
					enableSystem
					disableTransitionOnChange
				>
					<div data-page-root="" className="mx-auto flex min-h-dvh max-w-6xl flex-col px-5 sm:px-9">
						<SiteHeader />
						{children}
					</div>
				</ThemeProvider>
			</body>
		</html>
	);
}
