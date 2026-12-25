import { track } from "@/lib/analytics";
import { DownloadIcon } from "lucide-react";
import { Button } from "@/components/ui/button";

export function DownloadSheet({ src, name }: { src: string; name: string }) {
	return (
		<Button asChild variant="outline">
			<a
				target="_blank"
				rel="noopener noreferrer"
				href={src}
				onClick={() => track("download_requested", { sheet: src })}
				download
				title={"Download " + name + " WebP"}
			>
				<DownloadIcon />
				Download WebP
			</a>
		</Button>
	);
}
