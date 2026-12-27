const movements = {
	"chibi/hello": "Raise one hand and wave twice with a wink.",
	"chibi/idle": "Breathe slowly while a little companion circles overhead.",
	"chibi/thinking": "Tilt the head and bring one hand to the chin as three thought bubbles appear.",
	"chibi/creating": "Guide a floating companion to trace a star in midair.",
	"chibi/alive": "Jump joyfully as a little star opens its eyes, then land softly.",
	"chibi/oops": "Stumble as a companion splits into three, then catch them and recover.",
	"codi/typing": "Tap the keys of a small laptop and blink with a smile.",
	"codi/debugging": "Sweep a magnifying glass over the laptop and grin at the discovery.",
	"codi/building": "Raise a wooden mallet and tap a yellow block.",
	"codi/tests-passed": "Lift a green check badge and smile with closed eyes.",
	"codi/build-failed": "Show a red cross on the laptop and slump in disappointment.",
	"codi/deploying": "Launch a small red rocket from both hands.",
	"claudie/thinking": "Look up and tap a pencil against one cheek.",
	"claudie/writing": "Write in a spiral notebook and blink.",
	"claudie/reading": "Scan an open green book and turn the page.",
	"claudie/idea": "Point up as a yellow light bulb appears.",
	"claudie/confused": "Tilt the head and hug a notebook as a question mark appears.",
	"claudie/celebrating": "Raise both paws and cheer with eyes closed.",

	"byte/not-found":
		"Search for a missing page with a magnifying glass. Sweep it away from one eye and look around.",
	"byte/forbidden": "Brace both boots and tug a padlock on a red door twice before recoiling.",
	"byte/server-error":
		"Slump with crossed-out eyes and tiny antenna sparks, then reboot with a smile.",
	"byte/loading": "Watch the antenna as it wiggles from side to side with a blue loading ring.",
	"byte/error": "Lift a yellow warning triangle and shake it from side to side in surprise.",
	"byte/success": "Bend the knees and punch both fists upward with a green check on the chest.",
	"mochi/empty-cart": "Peer into an empty shopping cart, blink and glance around.",
	"mochi/order-placed": "Stamp a receipt and show the green check with a grin.",
	"mochi/processing": "Tuck blue tissue into a shipping carton, fold the flaps and blink.",
	"mochi/shipping": "Waddle in place carrying a taped parcel and swing the free flipper.",
	"mochi/delivered": "Offer a wrapped mint gift with a red bow and bow politely.",
	"mochi/payment-failed": "Study a declined payment card with a red cross, then frown.",
	"sprout/welcome": "Raise a hand and wave twice while the leaves sway.",
	"sprout/empty-state": "Lower a seed into a terracotta pot and pat the soil.",
	"sprout/in-progress": "Tip a blue watering can and let drops fall onto a seedling.",
	"sprout/achievement": "Jump with raised arms as a yellow flower opens between the leaves.",
	"sprout/reminder": "Ring a little gold handbell twice with a playful lean.",
	"sprout/streak-lost": "Lower the eyes and let the leaves wilt, then take a breath and perk up.",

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
	chibi: "a tiny artist and a floating companion of your own design",
	codi: "an ivory robot with a dark visor, mint eyes and a mint cat-ear hoodie",
	claudie: "a fluffy orange creature with a sunburst mane, peach cheeks and brown paws",

	byte: "a white robot with a navy screen, cyan eyes and a blue antenna",
	mochi: "a penguin courier with a red cap and tan satchel",
	sprout: "a green seed spirit with two leaves and an acorn clasp",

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
