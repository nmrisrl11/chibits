"use client";

import { createContext, useContext, useId, useState, type ReactNode } from "react";

const DialogContext = createContext<{
	active: string | null;
	setActive: (value: string | null) => void;
} | null>(null);

export function DialogProvider({ children }: { children: ReactNode }) {
	const [active, setActive] = useState<string | null>(null);

	return <DialogContext.Provider value={{ active, setActive }}>{children}</DialogContext.Provider>;
}

export function usePlaygroundDialog() {
	const id = useId();
	const context = useContext(DialogContext);

	if (!context) throw new Error("Missing DialogProvider");

	const { active, setActive } = context;

	return {
		open: active === id,
		covered: active !== null,
		setOpen: (open: boolean) => setActive(open ? id : null),
	};
}
