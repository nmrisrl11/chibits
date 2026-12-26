"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import * as DialogPrimitive from "@radix-ui/react-dialog";

import { Button } from "@/components/ui/button";
import { XIcon } from "lucide-react";

function Dialog({ ...props }: React.ComponentProps<typeof DialogPrimitive.Root>) {
	return <DialogPrimitive.Root data-slot="dialog" {...props} />;
}

function DialogTrigger({ ...props }: React.ComponentProps<typeof DialogPrimitive.Trigger>) {
	return <DialogPrimitive.Trigger data-slot="dialog-trigger" {...props} />;
}

function DialogPortal({ ...props }: React.ComponentProps<typeof DialogPrimitive.Portal>) {
	return <DialogPrimitive.Portal data-slot="dialog-portal" {...props} />;
}

function DialogClose({ ...props }: React.ComponentProps<typeof DialogPrimitive.Close>) {
	return <DialogPrimitive.Close data-slot="dialog-close" {...props} />;
}

function DialogOverlay({
	className,
	...props
}: React.ComponentProps<typeof DialogPrimitive.Overlay>) {
	return (
		<DialogPrimitive.Overlay
			data-slot="dialog-overlay"
			className={cn(
				"fixed inset-0 isolate z-50 bg-black/50 duration-100 dark:bg-black/70 data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0",
				className,
			)}
			{...props}
		/>
	);
}

function DrawerHandle({ onDismiss }: { onDismiss: () => void }) {
	const drag = React.useRef<{ id: number; y: number } | null>(null);

	function finish(event: React.PointerEvent<HTMLDivElement>) {
		if (drag.current?.id !== event.pointerId) return;

		const panel = event.currentTarget.parentElement;
		const distance = event.clientY - drag.current.y;

		drag.current = null;
		panel?.style.removeProperty("--drawer-offset");

		if (event.type === "pointerup" && distance > 80 && event.currentTarget.offsetHeight) {
			onDismiss();
		}
	}

	return (
		<div
			aria-hidden
			className="absolute inset-x-0 top-0 flex h-6 touch-none justify-center pt-2 md:hidden"
			onPointerDown={(event) => {
				if (drag.current || !event.isPrimary || event.button !== 0) return;

				event.currentTarget.setPointerCapture(event.pointerId);
				drag.current = { id: event.pointerId, y: event.clientY };
			}}
			onPointerMove={(event) => {
				if (drag.current?.id !== event.pointerId) return;

				const distance = Math.max(0, event.clientY - drag.current.y);

				event.currentTarget.parentElement?.style.setProperty("--drawer-offset", distance + "px");
			}}
			onPointerUp={finish}
			onPointerCancel={finish}
			onLostPointerCapture={finish}
		>
			<span className="h-1 w-10 rounded-full bg-muted-foreground/40" />
		</div>
	);
}

function DialogContent({
	className,
	children,
	showCloseButton = true,
	...props
}: React.ComponentProps<typeof DialogPrimitive.Content> & {
	showCloseButton?: boolean;
}) {
	const close = React.useRef<HTMLButtonElement>(null);

	return (
		<DialogPortal>
			<DialogOverlay />
			<DialogPrimitive.Content
				data-slot="dialog-content"
				className={cn(
					"fixed bottom-0 left-0 z-50 grid w-full gap-4 rounded-t-2xl bg-popover p-4 text-sm text-popover-foreground ring-1 ring-foreground/10 transition-none duration-200 outline-none max-md:translate-y-(--drawer-offset,0px) max-md:pb-[env(safe-area-inset-bottom)] md:top-1/2 md:bottom-auto md:left-1/2 md:max-w-sm md:-translate-x-1/2 md:-translate-y-1/2 md:rounded-xl md:duration-100 data-open:animate-in max-md:data-open:slide-in-from-bottom md:data-open:fade-in-0 md:data-open:zoom-in-95 data-closed:animate-out max-md:data-closed:slide-out-to-bottom md:data-closed:fade-out-0 md:data-closed:zoom-out-95",
					className,
				)}
				{...props}
			>
				{showCloseButton && <DrawerHandle onDismiss={() => close.current?.click()} />}
				{children}
				{showCloseButton && (
					<DialogPrimitive.Close ref={close} data-slot="dialog-close" asChild>
						<Button variant="ghost" className="absolute top-3 right-2 md:top-2" size="icon">
							<XIcon />
							<span className="sr-only">Close</span>
						</Button>
					</DialogPrimitive.Close>
				)}
			</DialogPrimitive.Content>
		</DialogPortal>
	);
}

function DialogHeader({ className, ...props }: React.ComponentProps<"div">) {
	return (
		<div
			data-slot="dialog-header"
			className={cn("flex flex-col gap-2 max-md:pt-6", className)}
			{...props}
		/>
	);
}

function DialogFooter({
	className,
	showCloseButton = false,
	children,
	...props
}: React.ComponentProps<"div"> & {
	showCloseButton?: boolean;
}) {
	return (
		<div
			data-slot="dialog-footer"
			className={cn(
				"-mx-4 -mb-4 flex flex-col-reverse gap-2 rounded-b-xl border-t bg-muted/50 p-4 sm:flex-row sm:justify-end",
				className,
			)}
			{...props}
		>
			{children}
			{showCloseButton && (
				<DialogPrimitive.Close asChild>
					<Button variant="outline">Close</Button>
				</DialogPrimitive.Close>
			)}
		</div>
	);
}

function DialogTitle({ className, ...props }: React.ComponentProps<typeof DialogPrimitive.Title>) {
	return (
		<DialogPrimitive.Title
			data-slot="dialog-title"
			className={cn("text-base leading-none font-medium", className)}
			{...props}
		/>
	);
}

function DialogDescription({
	className,
	...props
}: React.ComponentProps<typeof DialogPrimitive.Description>) {
	return (
		<DialogPrimitive.Description
			data-slot="dialog-description"
			className={cn(
				"text-sm text-muted-foreground *:[a]:underline *:[a]:underline-offset-3 *:[a]:hover:text-foreground",
				className,
			)}
			{...props}
		/>
	);
}

export {
	Dialog,
	DialogClose,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogOverlay,
	DialogPortal,
	DialogTitle,
	DialogTrigger,
};
