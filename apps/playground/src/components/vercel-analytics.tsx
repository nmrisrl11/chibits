"use client";

import { Analytics, type BeforeSendEvent } from "@vercel/analytics/next";
import brand from "@/lib/brand.json";

function filterEvent(event: BeforeSendEvent) {
	const url = URL.parse(event.url);

	if (
		!url ||
		url.origin !== brand.url ||
		url.pathname !== "/" ||
		!document.querySelector("[data-playground]")
	)
		return null;

	return { ...event, url: url.origin + "/" };
}

export function VercelAnalytics() {
	return <Analytics beforeSend={filterEvent} />;
}
