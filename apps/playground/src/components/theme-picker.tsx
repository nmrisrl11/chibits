"use client";

import { Trigger } from "@radix-ui/react-select";
import { MonitorIcon, MoonIcon, SunIcon } from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "./ui/button";
import { Select, SelectContent, SelectGroup, SelectItem } from "./ui/select";

export function ThemePicker() {
	const { theme, setTheme } = useTheme();

	return (
		<Select value={theme ?? "system"} onValueChange={setTheme}>
			<Trigger asChild>
				<Button variant="outline" size="icon" aria-label="Theme" title="Change theme">
					<SunIcon className="dark:hidden" />
					<MoonIcon className="hidden dark:block" />
				</Button>
			</Trigger>
			<SelectContent align="end">
				<SelectGroup>
					<SelectItem value="light">
						<SunIcon />
						Light
					</SelectItem>
					<SelectItem value="dark">
						<MoonIcon />
						Dark
					</SelectItem>
					<SelectItem value="system">
						<MonitorIcon />
						System
					</SelectItem>
				</SelectGroup>
			</SelectContent>
		</Select>
	);
}
