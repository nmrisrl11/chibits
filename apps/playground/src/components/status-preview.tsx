"use client";

import { useSearchParams, useRouter } from "next/navigation";
import Loading from "@/app/loading";
import PlaygroundError from "@/app/error";

export function StatusPreview({ children }: { children: React.ReactNode }) {
	const preview = useSearchParams().get("preview");
	const router = useRouter();

	if (preview === "loading") return <Loading />;

	if (preview === "error")
		return (
			<PlaygroundError
				error={Object.assign(new Error("UI preview"), { digest: "preview-500" })}
				reset={() => router.replace("/")}
			/>
		);

	return children;
}
