"use client";

import { createContext, useContext, useId, type MouseEvent, useState, type ReactNode } from "react";

type ActiveDialog = { id: string; trigger: HTMLButtonElement };

const DialogContext = createContext<{
	active: ActiveDialog | null;
	setActive: (value: ActiveDialog | null) => void;
} | null>(null);

export function DialogProvider({ children }: { children: ReactNode }) {
	const [active, setActive] = useState<ActiveDialog | null>(null);

	return <DialogContext.Provider value={{ active, setActive }}>{children}</DialogContext.Provider>;
}

export function usePlaygroundDialog(onOpen?: () => void) {
	const id = useId();
	const context = useContext(DialogContext);

	if (!context) throw new Error("Missing DialogProvider");

	const { active, setActive } = context;

	return {
		open: active?.id === id,
		covered: active !== null,
		triggerProps: {
			type: "button" as const,
			"aria-haspopup": "dialog" as const,
			"aria-expanded": active?.id === id,
			onClick: (event: MouseEvent<HTMLButtonElement>) => {
				setActive({ id, trigger: event.currentTarget });
				onOpen?.();
			},
		},
		active,
		close: () => setActive(null),
	};
}
