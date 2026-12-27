"use client";

import { Slot } from "@radix-ui/react-slot";
import { useState, type ReactElement, type ReactNode } from "react";

const load = () => import("./select");

export type PickerProps = {
	name?: string;
	value: string;
	options: { value: string; label: string; icon?: ReactNode }[];
	onValueChange: (value: string) => void;
	align?: "center" | "end";
	children: ReactElement;
};

export function Picker(props: PickerProps) {
	const [Select, setSelect] = useState<typeof import("./select").default | null>(null);

	if (Select) return <Select {...props} />;

	async function open(trigger: HTMLElement) {
		trigger.focus({ preventScroll: true });

		const menu = await load();

		if (document.activeElement === trigger) setSelect(() => menu.default);
	}

	return (
		<Slot
			role="combobox"
			aria-haspopup="listbox"
			aria-expanded={false}
			onFocus={() => void load()}
			onPointerEnter={() => void load()}
			onClick={(event) => void open(event.currentTarget)}
			onKeyDown={(event) => {
				if (event.key === "ArrowDown" || event.key === "ArrowUp") {
					event.preventDefault();
					void open(event.currentTarget);
				} else if (
					event.key.length === 1 &&
					event.key !== " " &&
					!event.metaKey &&
					!event.ctrlKey &&
					!event.altKey
				) {
					const match = props.options.find((item) =>
						item.label.toLowerCase().startsWith(event.key.toLowerCase()),
					);

					if (match) props.onValueChange(match.value);
				}
			}}
		>
			{props.children}
		</Slot>
	);
}
