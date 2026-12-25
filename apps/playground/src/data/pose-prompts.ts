const movements = {
	"nomer/wave":
		"Give a friendly double wave, blink once and lower the hand. Keep both feet planted.",
	"nomer/celebrate":
		"Crouch, jump with both arms raised and land softly. Let the confetti settle before looping.",
	"nomer/offline":
		"Check a phone for a signal, raise it overhead, then lower it with a puzzled look.",
	"nomer/lookout":
		"Shade the eyes with one hand and scan the horizon left to right, pausing to blink.",
	"nomer/sleep":
		"Sit hugging a pillow and nod off. Let the shoulders rise and fall gently with each breath.",
	"nomer/empty":
		"Peek into an empty box and blink in surprise. Keep the box steady as the head tilts.",
	"tala/sow": "Pinch a seed, drop it into the soil and pat the soil flat.",
	"tala/water":
		"Tip a watering can over a seedling, let a few drops fall and return the can upright.",
	"tala/repot":
		"Lift a seedling by its root ball, settle it into a larger pot and press the soil down.",
	"tala/prune": "Open the shears, snip a wayward stem and follow the falling leaf with a glance.",
	"tala/harvest": "Pull an oversized carrot from the soil, rock back and smile as it comes free.",
	"tala/wheelbarrow":
		"Push a wheelbarrow full of flowers in place. Match the turning wheel to the walking rhythm.",
	"tibo/limit-reached":
		"Hold up a depleted meter and squeeze the eyes shut in frustration. Keep both hands on the meter.",
	"tibo/waiting": "Check a wristwatch, tap one foot twice and glance back at the time.",
	"tibo/almost-there":
		"Raise one hand above a big red reset button, hesitate, then hover just above it without pressing.",
	"tibo/reset": "Press a reset button, watch a circular arrow turn and relax the shoulders.",
	"tibo/token-drop":
		"Tip a pouch with both hands and grin as gold tokens tumble out and bounce on the ground.",
	"tibo/restored":
		"Show a depleted meter filling up, then give a cheerful thumbs-up as it reaches full.",
	"dog/paw-wave":
		"Sit, lift one front paw for a little wave and wag the tail. Keep the other paw planted.",
	"dog/head-tilt": "Perk up both ears and tilt the head from side to side with a curious blink.",
	"dog/fetch": "Bound after a bouncing ball, catch it gently and trot back with a wagging tail.",
	"dog/beg": "Balance on the hindquarters with front paws tucked and bob gently while looking up.",
	"dog/shake-off": "Shake from nose to tail. Let the ears flap a beat behind the head.",
	"dog/nap": "Rest the chin on the front paws and breathe slowly with a tiny ear twitch.",
	"cat/yarn-chase":
		"Bat a ball of yarn and scamper after it. Keep the strand attached as the ball rolls.",
	"cat/stretch": "Plant the front paws, lower the chest and lift the tail in a long stretch.",
	"cat/groom": "Lick one paw and sweep it over the cheek twice, closing the eyes on contact.",
	"cat/pounce":
		"Crouch, wiggle the hindquarters, spring forward and land with both front paws together.",
	"cat/knead":
		"Alternate the front paws on a cushion. Compress the fabric under each paw and blink slowly.",
	"cat/doze":
		"Curl the tail around the body, let the eyelids droop and nod off with a gentle breathing loop.",
};

export type PoseKey = keyof typeof movements;

const subjects = {
	nomer: "a young designer in a dark jacket",
	tala: "a friendly gardener",
	tibo: "a gamer in a hoodie",
	dog: "a playful puppy",
	cat: "a curious kitten",
};

export function posePrompt(key: PoseKey) {
	const subject = subjects[key.split("/")[0] as keyof typeof subjects];

	return (
		"$chibits Create an original chibi mascot based on " +
		subject +
		". " +
		movements[key] +
		" Make a seamless transparent WebP loop and show me the offline preview before integrating it into React."
	);
}
