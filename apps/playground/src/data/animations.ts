import { assetUrl, gallerySource } from "../lib/assets.ts";
import type { Animation } from "chibits";
import type { PoseKey } from "./pose-prompts";

type Preset = Pick<Animation, "durations" | "shadowWidth"> &
	Partial<Omit<Animation, "src" | "durations" | "shadowWidth">>;

function pose(name: string, path: PoseKey, settings: Preset) {
	const {
		columns = 3,
		rows = 2,
		sequence = Array.from({ length: columns * rows }, (_, i) => i),
		...options
	} = settings;
	const animation: Animation = {
		src: assetUrl("/mascots/" + path + ".webp"),
		columns,
		rows,
		sequence,
		...options,
	};

	const src = gallerySource(animation.src);

	return {
		name,
		poseKey: path,
		animation,
		preview: src === animation.src ? animation : { ...animation, src },
	};
}

export const characters = {
	"Chibi & Bit": [
		pose("Hello", "chibi/hello", {
			columns: 3,
			rows: 2,
			sequence: [0, 1, 2, 3, 4, 5, 4, 3, 2, 1],
			durations: [390, 90, 100, 130, 110, 210, 110, 150, 110, 200],
			baseline: 90,
			scale: 1,
			shadowWidth: 38,
		}),
		pose("Idle", "chibi/idle", {
			columns: 4,
			rows: 3,
			sequence: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
			durations: [590, 250, 230, 230, 220, 220, 320, 290, 235, 235, 240, 540],
			baseline: 90,
			scale: 1,
			shadowWidth: 38,
		}),
		pose("Thinking", "chibi/thinking", {
			columns: 3,
			rows: 2,
			sequence: [0, 1, 2, 3, 4, 5, 4, 3, 2, 1],
			durations: [320, 195, 210, 205, 210, 550, 175, 175, 180, 180],
			baseline: 90,
			scale: 1,
			shadowWidth: 38,
		}),
		pose("Creating", "chibi/creating", {
			columns: 4,
			rows: 3,
			sequence: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
			durations: [240, 150, 160, 150, 150, 150, 150, 150, 150, 150, 400, 400],
			baseline: 90,
			scale: 1,
			shadowWidth: 38,
		}),
		pose("Alive!", "chibi/alive", {
			columns: 3,
			rows: 3,
			sequence: [0, 1, 2, 3, 4, 5, 6, 7, 8],
			durations: [155, 215, 180, 110, 190, 110, 145, 115, 280],
			baseline: 90,
			scale: 1,
			shadowWidth: 38,
			shadowScale: [1, 1, 1, 0.8, 0.65, 0.8, 1, 1, 1],
		}),
		pose("Oops", "chibi/oops", {
			columns: 4,
			rows: 3,
			sequence: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
			durations: [260, 150, 125, 125, 130, 155, 145, 240, 150, 140, 155, 425],
			baseline: 90,
			scale: 1,
			shadowWidth: 38,
		}),
	],
	Nomer: [
		pose("Wave", "nomer/wave", {
			sequence: [0, 1, 2, 1, 3, 4, 0, 1, 2, 1, 5],
			durations: [300, 95, 145, 95, 105, 160, 300, 95, 145, 95, 740],
			shadowWidth: 46,
		}),
		pose("Celebrate", "nomer/celebrate", {
			columns: 4,
			rows: 4,
			durations: [620, 145, 42, 42, 42, 42, 42, 42, 42, 42, 42, 42, 42, 42, 125, 360],
			scale: 1.15,
			shadowWidth: 46,
			shadowScale: [1, 1, 1, 0.9, 0.82, 0.74, 0.68, 0.63, 0.62, 0.63, 0.68, 0.74, 0.82, 0.92, 1, 1],
		}),
		pose("Offline", "nomer/offline", {
			sequence: [0, 1, 2, 3, 2, 1, 4, 5],
			durations: [520, 200, 260, 700, 260, 200, 470, 620],
			scale: 1.04,
			shadowWidth: 32,
		}),
		pose("Lookout", "nomer/lookout", {
			sequence: [0, 1, 0, 2, 3, 4, 5, 2],
			durations: [510, 430, 155, 90, 145, 530, 220, 80],
			shadowWidth: 46,
			baseline: 93.1,
			scale: 1.035,
		}),
		pose("Sleep", "nomer/sleep", {
			columns: 2,
			durations: [720, 660, 760, 710],
			scale: 1.02,
			shadowWidth: 71,
		}),
		pose("Empty", "nomer/empty", {
			sequence: [0, 5, 1, 5, 2, 3, 4, 3, 5],
			durations: [420, 230, 520, 230, 105, 320, 680, 320, 230],
			shadowWidth: 77,
		}),
	],
	Tala: [
		pose("Sowing", "tala/sow", {
			durations: [460, 170, 90, 170, 150, 600],
			baseline: 94.4,
			shadowWidth: 76,
			scale: 1.01,
		}),
		pose("Watering", "tala/water", {
			sequence: [0, 1, 2, 3, 2, 3, 4, 1, 5],
			durations: [600, 220, 140, 160, 140, 160, 150, 230, 460],
			baseline: 94.8,
			shadowWidth: 60,
			scale: 1.045,
		}),
		pose("Repotting", "tala/repot", {
			columns: 4,
			sequence: [0, 1, 2, 3, 4, 5, 4, 5, 6, 7],
			durations: [320, 430, 170, 180, 220, 170, 190, 180, 630, 840],
			baseline: 94.4,
			shadowWidth: 72,
			scale: 0.99,
		}),
		pose("Pruning", "tala/prune", {
			durations: [480, 200, 100, 160, 160, 700],
			baseline: 94.8,
			shadowWidth: 74,
			scale: 1.035,
		}),
		pose("Harvesting", "tala/harvest", {
			columns: 4,
			durations: [490, 320, 220, 100, 350, 190, 300, 950],
			shadowWidth: 59,
		}),
		pose("Wheelbarrow", "tala/wheelbarrow", {
			columns: 4,
			durations: [125, 125, 125, 125, 125, 125, 125, 125],
			baseline: 94.1,
			shadowWidth: 78,
			scale: 1.035,
		}),
	],
	Tibo: [
		pose("Limit reached", "tibo/limit-reached", {
			durations: [420, 230, 460, 130, 400, 310],
			baseline: 94.1,
			shadowWidth: 42,
			scale: 1.02,
		}),
		pose("Waiting", "tibo/waiting", {
			durations: [520, 260, 140, 130, 220, 380],
			baseline: 94.1,
			shadowWidth: 43,
			scale: 1.05,
		}),
		pose("Almost there", "tibo/almost-there", {
			durations: [390, 140, 110, 420, 140, 160],
			baseline: 94.4,
			shadowWidth: 73,
			scale: 1.06,
		}),
		pose("Reset", "tibo/reset", {
			durations: [620, 90, 65, 230, 120, 300],
			baseline: 93.75,
			shadowWidth: 72,
			scale: 1.08,
		}),
		pose("Token drop", "tibo/token-drop", {
			durations: [480, 170, 130, 120, 160, 950],
			baseline: 94.4,
			shadowWidth: 63,
			scale: 1.06,
		}),
		pose("Restored", "tibo/restored", {
			sequence: [0, 1, 2, 3, 4, 5, 4, 3, 2, 1],
			durations: [420, 120, 120, 170, 140, 520, 130, 120, 120, 120],
			baseline: 94.4,
			shadowWidth: 43,
		}),
	],
	Dog: [
		pose("Paw wave", "dog/paw-wave", {
			columns: 4,
			sequence: [0, 1, 2, 3, 4, 5, 2, 3, 2, 6, 7],
			durations: [380, 110, 150, 115, 135, 110, 110, 115, 105, 130, 255],
			shadowWidth: 58,
			baseline: 93.1,
		}),
		pose("Head tilt", "dog/head-tilt", {
			durations: [450, 420, 200, 460, 155, 340],
			shadowWidth: 57,
			baseline: 94,
		}),
		pose("Fetch", "dog/fetch", {
			durations: [95, 95, 110, 95, 85, 85],
			shadowWidth: 66,
			baseline: 94,
			shadowScale: [0.78, 1, 1, 1, 0.74, 0.66],
		}),
		pose("Beg", "dog/beg", {
			durations: [420, 160, 300, 130, 170, 350],
			shadowWidth: 54,
			baseline: 94,
		}),
		pose("Shake off", "dog/shake-off", {
			durations: [650, 80, 85, 100, 110, 380],
			shadowWidth: 57,
			baseline: 94,
		}),
		pose("Nap", "dog/nap", {
			durations: [470, 290, 320, 850, 570, 460],
			shadowWidth: 77,
			baseline: 94,
		}),
	],
	Cat: [
		pose("Yarn chase", "cat/yarn-chase", {
			columns: 4,
			sequence: [0, 1, 2, 3, 4, 5, 6, 7],
			durations: [420, 220, 180, 85, 95, 220, 155, 195],
			shadowWidth: 63,
			baseline: 92,
		}),
		pose("Stretch", "cat/stretch", {
			durations: [490, 215, 370, 460, 210, 420],
			shadowWidth: 68,
			baseline: 94,
		}),
		pose("Groom", "cat/groom", {
			durations: [550, 150, 240, 240, 360, 460],
			shadowWidth: 55,
			baseline: 94,
		}),
		pose("Pounce", "cat/pounce", {
			durations: [540, 160, 90, 120, 100, 245],
			shadowWidth: 62,
			baseline: 94,
			shadowScale: [1, 1, 0.9, 0.63, 0.98, 1],
		}),
		pose("Knead", "cat/knead", {
			durations: [235, 140, 230, 160, 220, 150],
			shadowWidth: 69,
			baseline: 94,
		}),
		pose("Doze", "cat/doze", {
			durations: [750, 600, 770, 430, 215, 840],
			shadowWidth: 77,
			baseline: 94,
		}),
	],
	Byte: [
		pose("404 Not found", "byte/not-found", {
			columns: 4,
			durations: [380, 130, 240, 130, 240, 90, 140, 180],
			baseline: 94,
			shadowWidth: 43,
		}),
		pose("403 Forbidden", "byte/forbidden", {
			columns: 4,
			durations: [410, 130, 130, 260, 140, 180, 140, 260],
			baseline: 94,
			shadowWidth: 68,
		}),
		pose("500 Server error", "byte/server-error", {
			columns: 3,
			durations: [450, 110, 170, 320, 160, 540],
			baseline: 94,
			shadowWidth: 43,
		}),
		pose("Loading", "byte/loading", {
			columns: 4,
			durations: [140, 120, 150, 100, 140, 150, 140, 120],
			baseline: 94,
			shadowWidth: 43,
		}),
		pose("Error", "byte/error", {
			columns: 3,
			durations: [500, 150, 130, 140, 390, 170],
			baseline: 94,
			shadowWidth: 43,
		}),
		pose("Success", "byte/success", {
			columns: 4,
			durations: [450, 140, 110, 130, 500, 140, 100, 200],
			baseline: 94,
			shadowWidth: 43,
		}),
	],
	Mochi: [
		pose("Empty cart", "mochi/empty-cart", {
			columns: 4,
			durations: [500, 160, 150, 280, 100, 240, 240, 240],
			baseline: 94,
			shadowWidth: 70,
		}),
		pose("Order placed", "mochi/order-placed", {
			columns: 3,
			durations: [430, 100, 130, 120, 200, 600],
			baseline: 94,
			shadowWidth: 46,
		}),
		pose("Processing", "mochi/processing", {
			columns: 4,
			durations: [510, 145, 160, 150, 140, 165, 140, 600, 145, 120, 100, 100, 115, 130],
			baseline: 94,
			shadowWidth: 62,
			sequence: [0, 1, 2, 3, 4, 5, 6, 7, 6, 5, 4, 3, 2, 1],
		}),
		pose("Shipping", "mochi/shipping", {
			columns: 4,
			durations: [155, 110, 120, 115, 150, 110, 120, 115],
			baseline: 94,
			shadowWidth: 52,
		}),
		pose("Delivered", "mochi/delivered", {
			columns: 4,
			durations: [420, 170, 140, 180, 260, 200, 280, 180],
			baseline: 94,
			shadowWidth: 48,
		}),
		pose("Payment failed", "mochi/payment-failed", {
			columns: 3,
			durations: [410, 140, 170, 260, 120, 510],
			baseline: 94,
			shadowWidth: 47,
		}),
	],
	Sprout: [
		pose("Welcome", "sprout/welcome", {
			columns: 4,
			durations: [430, 160, 150, 130, 110, 170, 150, 250],
			baseline: 94,
			shadowWidth: 34,
		}),
		pose("Empty state", "sprout/empty-state", {
			columns: 4,
			durations: [350, 160, 170, 230, 190, 180, 120, 320],
			baseline: 94,
			shadowWidth: 62,
		}),
		pose("In progress", "sprout/in-progress", {
			columns: 4,
			durations: [450, 170, 150, 140, 140, 230, 180, 240],
			baseline: 94,
			shadowWidth: 60,
		}),
		pose("Achievement", "sprout/achievement", {
			columns: 4,
			durations: [450, 150, 150, 130, 260, 450, 170, 230],
			baseline: 94,
			shadowWidth: 34,
			shadowScale: [1, 1, 0.57, 0.76, 0.9, 1, 1, 1],
		}),
		pose("Reminder", "sprout/reminder", {
			columns: 3,
			durations: [450, 150, 130, 140, 170, 230],
			baseline: 94,
			shadowWidth: 34,
		}),
		pose("Streak lost", "sprout/streak-lost", {
			columns: 4,
			durations: [370, 200, 190, 180, 480, 230, 280, 260],
			baseline: 94,
			shadowWidth: 34,
		}),
	],
	Codi: [
		pose("Typing", "codi/typing", {
			columns: 2,
			durations: [145, 105, 135, 110],
			baseline: 94,
			shadowWidth: 39,
		}),
		pose("Debugging", "codi/debugging", {
			columns: 2,
			durations: [480, 160, 220, 550, 180, 160],
			baseline: 94,
			shadowWidth: 39,
			sequence: [0, 1, 2, 3, 2, 1],
		}),
		pose("Building", "codi/building", {
			columns: 2,
			durations: [260, 240, 85, 350],
			baseline: 92,
			shadowWidth: 32,
		}),
		pose("Tests passed", "codi/tests-passed", {
			columns: 2,
			durations: [440, 140, 180, 700, 170, 140],
			baseline: 94,
			shadowWidth: 39,
			sequence: [0, 1, 2, 3, 2, 1],
		}),
		pose("Build failed", "codi/build-failed", {
			columns: 2,
			durations: [520, 145, 230, 780, 160, 120],
			baseline: 94,
			shadowWidth: 39,
			sequence: [0, 1, 2, 3, 2, 1],
		}),
		pose("Deploying", "codi/deploying", {
			columns: 2,
			durations: [610, 210, 125, 580],
			baseline: 94,
			shadowWidth: 39,
		}),
	],
	Claudie: [
		pose("Thinking", "claudie/thinking", {
			columns: 2,
			durations: [430, 200, 155, 590, 170, 180],
			baseline: 94,
			shadowWidth: 39,
			sequence: [0, 1, 2, 3, 2, 1],
		}),
		pose("Writing", "claudie/writing", {
			columns: 2,
			durations: [180, 120, 170, 125],
			baseline: 94,
			shadowWidth: 39,
		}),
		pose("Reading", "claudie/reading", {
			columns: 2,
			durations: [420, 360, 170, 240],
			baseline: 94,
			shadowWidth: 39,
		}),
		pose("Idea", "claudie/idea", {
			columns: 2,
			durations: [640, 180, 160, 780, 140, 160],
			baseline: 94,
			shadowWidth: 39,
			sequence: [0, 1, 2, 3, 2, 1],
		}),
		pose("Confused", "claudie/confused", {
			columns: 2,
			durations: [500, 170, 260, 600, 210, 170],
			baseline: 94,
			shadowWidth: 39,
			sequence: [0, 1, 2, 3, 2, 1],
		}),
		pose("Celebrating", "claudie/celebrating", {
			columns: 2,
			durations: [420, 145, 160, 350, 140, 120],
			baseline: 94,
			shadowWidth: 39,
			sequence: [0, 1, 2, 3, 2, 1],
		}),
	],
};
