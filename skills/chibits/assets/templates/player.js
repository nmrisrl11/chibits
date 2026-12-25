const get = (id) => document.getElementById(id);

const media = matchMedia("(prefers-reduced-motion: reduce)");
const items = JSON.parse(get("items").textContent);

function card(a) {
	const el = document.querySelector("template").content.firstElementChild.cloneNode(true);

	document.querySelector("main").append(el);

	const sprite = el.querySelector("i");
	const range = el.querySelector("input");
	const [prev, toggle, next] = el.querySelectorAll("button");
	const count = a.columns * a.rows;
	const base = a.baseline ?? 95;
	const link = el.querySelector("a");

	el.querySelector("strong").textContent = a.name;
	link.href = a.url;
	link.download = a.name
		.split(" / ")
		.pop()
		.replace(/\.json$/, ".webp");
	link.textContent =
		"Download · " + a.columns + " × " + a.rows + " · " + (a.bytes / 1024).toFixed(1) + " KiB";
	range.max = count - 1;
	el.style.setProperty("--width", (a.shadowWidth ?? 48) + "%");
	sprite.style.backgroundImage = "url(" + a.url + ")";
	sprite.style.backgroundSize =
		count === 1 ? "contain" : a.columns * 100 + "% " + a.rows * 100 + "%";
	sprite.style.transformOrigin = "50% " + base + "%";
	sprite.style.transform = "translateY(" + (95 - base) + "%) scale(" + (a.scale ?? 1) + ")";

	let position = 0,
		elapsed = 0,
		active = !media.matches && count > 1;

	function draw(f = a.sequence[position]) {
		sprite.style.backgroundPosition =
			count === 1
				? "center"
				: (100 * (f % a.columns)) / Math.max(1, a.columns - 1) +
					"% " +
					(100 * Math.floor(f / a.columns)) / Math.max(1, a.rows - 1) +
					"%";
		el.style.setProperty("--s", a.shadowScale?.[f] ?? 1);
		range.value = f;
		el.querySelector("output").value = f + 1 + " / " + count;
		toggle.textContent = active ? "Pause" : "Play";
	}

	function set(play, restart = false) {
		active = play && count > 1;

		if (restart) {
			position = 0;
			elapsed = 0;
		}

		draw();
	}

	function seek(f) {
		active = false;
		elapsed = 0;
		position = Math.max(0, a.sequence.indexOf(f));
		draw(f);
		sync();
	}

	prev.onclick = () => seek((+range.value + count - 1) % count);
	next.onclick = () => seek((+range.value + 1) % count);
	range.oninput = () => seek(+range.value);
	toggle.onclick = () => {
		set(!active);
		sync();
	};

	if (count === 1) {
		el.querySelector("footer").style.display = "none";
		range.hidden = true;
	}

	draw();

	return {
		set,
		active: () => active,
		tick(dt) {
			if (!active) return;

			elapsed += dt;

			while (elapsed >= a.durations[position]) {
				elapsed -= a.durations[position];
				position = (position + 1) % a.sequence.length;
				draw();
			}
		},
	};
}

const cards = items.map(card);

const playing = () => cards.some((c) => c.active());

let last = 0;
let tickId;

function sync() {
	if (playing() && tickId === undefined) {
		last = performance.now();
		tickId = requestAnimationFrame(loop);
	} else if (!playing() && tickId !== undefined) {
		cancelAnimationFrame(tickId);
		tickId = undefined;
	}

	get("all").textContent = playing() ? "Pause all" : "Play all";
}

function all(play, restart) {
	cards.forEach((c) => c.set(play, restart));
	sync();
}

get("all").onclick = () => all(!playing());
get("restart").onclick = () => all(true, true);
get("size").onchange = () => document.body.style.setProperty("--size", get("size").value);
media.onchange = () => {
	if (media.matches) all(false, true);
};
sync();

function loop(now) {
	const delta = Math.min(100, now - last) * Number(get("speed").value);

	last = now;
	cards.forEach((c) => c.tick(delta));
	tickId = requestAnimationFrame(loop);
}

if (!items.some((a) => a.columns * a.rows > 1))
	for (const id of ["all", "restart", "speed"]) get(id).hidden = true;
