import { useEffect, useState } from "react";
import brand from "@/lib/brand.json";

export function useCopy() {
	const [status, setStatus] = useState<"ready" | "copied" | "manual">("ready");

	useEffect(() => {
		if (status === "copied") {
			const timer = setTimeout(() => setStatus("ready"), 2400);

			return () => clearTimeout(timer);
		}
	}, [status]);

	async function copy(code: string) {
		try {
			await navigator.clipboard.writeText(code);
			setStatus("copied");
			window.dispatchEvent(new Event(brand.copiedEvent));

			return true;
		} catch {
			setStatus("manual");

			return false;
		}
	}

	return { status, copy };
}
