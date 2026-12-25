import { StatusPage } from "@/components/status-page";
import brand from "@/lib/brand.json";

export const metadata = {
	title: brand.status[404].title + " · " + brand.name,
	robots: { index: false, follow: false },
};

export default function NotFound() {
	return <StatusPage code={404} />;
}
