"use client";

import { StatusPage } from "@/components/status-page";

export default function PlaygroundError({
	error,
	retry,
	reset,
}: {
	error: Error & { digest?: string };
	retry?: () => void;
	reset: () => void;
}) {
	return <StatusPage code={500} digest={error.digest} retry={retry ?? reset} />;
}
