import { useId } from "react";

export function GuideChoice({
	label,
	options,
	second,
	onChange,
}: {
	label: string;
	options: [string, string];
	second: boolean;
	onChange: (value: boolean) => void;
}) {
	const name = useId();

	return (
		<fieldset className="my-2 grid min-w-0 grid-cols-2 rounded-lg bg-muted p-1">
			<legend className="sr-only">{label}</legend>
			{options.map((option, index) => (
				<label
					key={option}
					className="relative flex min-h-9 cursor-pointer items-center justify-center rounded-md px-1 text-center text-sm font-medium text-muted-foreground has-checked:bg-background has-checked:text-foreground has-checked:shadow-sm has-focus-visible:ring-2 has-focus-visible:ring-ring"
				>
					<input
						type="radio"
						className="sr-only"
						name={name}
						checked={second === (index === 1)}
						onChange={() => onChange(index === 1)}
					/>
					{option}
				</label>
			))}
		</fieldset>
	);
}
