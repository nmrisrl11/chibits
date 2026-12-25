import { SiteHeader } from "@/components/site-header";
import { title, isPublic } from "@/lib/site";
import brand from "@/lib/brand.json";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";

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
			data-scroll-behavior="smooth"
			lang={brand.language}
			className={GeistSans.variable + " " + GeistMono.variable}
		>
			<body className="font-sans antialiased">
				<div className="mx-auto flex min-h-dvh max-w-6xl flex-col px-5 sm:px-9">
					<SiteHeader />
					{children}
				</div>
			</body>
		</html>
	);
}
