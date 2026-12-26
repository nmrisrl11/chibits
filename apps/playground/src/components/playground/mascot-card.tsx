import { track } from "@/lib/analytics";
import { usePlaygroundDialog } from "@/components/dialog-provider";
import { useCardVisibility } from "./use-card-visibility";
import { usePreview } from "./opening-frames";
import { ArrowUpRightIcon } from "lucide-react";
import { Chibit } from "chibits";
import { Dialog, DialogTrigger } from "@/components/ui/dialog";
import dynamic from "next/dynamic";
import { type ComponentProps } from "react";

const FrameInspector = dynamic(() =>
	import("./inspector/frame-inspector").then((m) => m.FrameInspector),
);

type Props = ComponentProps<typeof FrameInspector> & {
	size: number;
	eager: boolean;
	preloadOnWideScreens: boolean;
	preview: ComponentProps<typeof Chibit>["animation"];
};

export function MascotCard({ size, eager, preloadOnWideScreens, preview, ...props }: Props) {
	const { name, animation, shadow, playing, speed } = props;
	const { open, setOpen, covered } = usePlaygroundDialog();
	const { stage, loaded, visible } = useCardVisibility();
	const displayed = usePreview(props.poseKey, preview, visible);
	const count = animation.columns * animation.rows;

	return (
		<Dialog
			open={open}
			onOpenChange={(next) => {
				setOpen(next);

				if (next) track("inspector_opened", { sheet: animation.src });
			}}
		>
			<DialogTrigger className="group flex w-full flex-col overflow-hidden rounded-2xl border bg-background text-left transition-[translate,border-color,box-shadow] duration-150 ease-out hover:border-ring motion-safe:hover:-translate-y-0.5 motion-safe:hover:shadow-sm motion-safe:active:translate-y-0">
				<span
					ref={stage}
					className="flex h-48 w-full items-center justify-center sprite-stage px-2 pt-5 sm:h-52"
				>
					{(eager || preloadOnWideScreens || loaded) && (
						<span className={preloadOnWideScreens && !loaded ? "opening-preview" : "contents"}>
							<Chibit
								respectReducedMotion={false}
								animation={displayed}
								size={size}
								shadow={shadow}
								speed={speed}
								playing={playing && visible && !covered}
							/>
						</span>
					)}
				</span>
				<span className="flex w-full items-center justify-between gap-1 border-t px-3 py-3 sm:px-4">
					<span className="flex flex-col">
						<span className="sr-only">Inspect </span>
						<strong className="text-sm font-medium">{name}</strong>{" "}
						<span className="font-mono text-xs text-muted-foreground">{count} frames</span>
					</span>
					<ArrowUpRightIcon
						aria-hidden
						className="size-4 text-muted-foreground group-hover:text-foreground"
					/>
				</span>
			</DialogTrigger>
			{open && <FrameInspector {...props} />}
		</Dialog>
	);
}
