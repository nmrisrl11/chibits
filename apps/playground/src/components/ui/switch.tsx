"use client";

type Props = { name: string; checked: boolean; onCheckedChange: (checked: boolean) => void };

export function Switch({ name, checked, onCheckedChange }: Props) {
	return (
		<button
			type="button"
			role="switch"
			name={name}
			aria-checked={checked}
			onClick={() => onCheckedChange(!checked)}
			className="relative inline-flex h-[18.4px] w-8 shrink-0 items-center rounded-full border border-muted-foreground bg-input transition-colors outline-none after:absolute after:-inset-x-3 after:-inset-y-2 focus-visible:ring-3 focus-visible:ring-ring/50 aria-checked:bg-primary forced-colors:aria-checked:bg-[Highlight]"
		>
			<span
				className={
					"size-4 rounded-full transition-transform " +
					(checked
						? "translate-x-[calc(100%-2px)] bg-primary-foreground"
						: "bg-background dark:bg-foreground")
				}
			/>
		</button>
	);
}
