"use client";

import { MonitorIcon, MoonIcon, SunIcon } from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "./ui/button";
import { Picker } from "./ui/picker";

export function ThemePicker() {
	const { theme, setTheme } = useTheme();

	return (
		<Picker
			value={theme ?? "system"}
			onValueChange={setTheme}
			align="end"
			options={[
				{ value: "light", label: "Light", icon: <SunIcon /> },
				{ value: "dark", label: "Dark", icon: <MoonIcon /> },
				{ value: "system", label: "System", icon: <MonitorIcon /> },
			]}
		>
			<Button variant="outline" size="icon" aria-label="Theme" title="Change theme">
				<SunIcon className="dark:hidden" />
				<MoonIcon className="hidden dark:block" />
			</Button>
		</Picker>
	);
}
