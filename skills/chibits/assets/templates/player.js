const get = (id) => document.getElementById(id);

const media = matchMedia("(prefers-reduced-motion: reduce)");
const items = JSON.parse(get("items").textContent);

function inspection(el, a) {
	const { size, review, alphaReview, bounds, warnings } = a.report;
	const panel = document.createElement("details");
	const summary = document.createElement("summary");

	summary.textContent =
		"Inspect · " +
		bounds.length +
		" drawings · " +
		(review.length + alphaReview.length) +
		" regions · " +
		warnings.length +
		" motion flags";
	panel.append(summary);
	el.append(panel);
	panel.ontoggle = async () => {
		if (!panel.open || panel.dataset.loaded) return;

		panel.dataset.loaded = "yes";

		const img = new Image();

		img.src = a.url;
		await img.decode();

		function heading(text) {
			const p = document.createElement("p");

			p.textContent = text;
			panel.append(p);

			const row = document.createElement("div");

			row.className = "proof";
			panel.append(row);

			return row;
		}

		for (const warning of warnings) heading(warning);

		const strip = heading("Cells in drawing order · white, black, transparent");

		for (const cell of bounds.keys()) {
			const canvas = document.createElement("canvas");

			canvas.width = 384;
			canvas.height = 128;
			canvas.setAttribute("aria-label", "Cell " + cell);

			const ctx = canvas.getContext("2d");

			ctx.fillStyle = "white";
			ctx.fillRect(0, 0, 128, 128);
			ctx.fillStyle = "black";
			ctx.fillRect(128, 0, 128, 128);

			for (const x of [0, 128, 256])
				ctx.drawImage(
					img,
					(cell % a.columns) * size,
					Math.floor(cell / a.columns) * size,
					size,
					size,
					x,
					0,
					128,
					128,
				);

			strip.append(document.createTextNode("Cell " + cell), canvas);
		}

		const groups = Map.groupBy([...alphaReview, ...review], (p) => p.issue ?? "Pale region");

		for (const [issue, flags] of groups) {
			const row = heading(issue + " · cell @ x,y");

			const clusters = [];

			for (const flag of flags) {
				const nearby = clusters.find(
					([first, ...others]) =>
						Math.abs(first.x - flag.x) <= 3 &&
						Math.abs(first.y - flag.y) <= 3 &&
						Math.max(first.count, flag.count) <= 2 * Math.min(first.count, flag.count) &&
						first.cell !== flag.cell &&
						!others.some((item) => item.cell === flag.cell),
				);

				if (nearby) nearby.push(flag);
				else clusters.push([flag]);
			}

			for (const cluster of clusters) {
				let group = row;

				if (cluster.length > 1) {
					const fold = document.createElement("details");
					const title = document.createElement("summary");

					title.textContent =
						cluster.length + " similar crops near " + cluster[0].x + "," + cluster[0].y;
					group = document.createElement("div");
					group.className = "proof";
					fold.append(title, group);
					row.append(fold);
				}

				for (const { cell, x, y, count } of cluster) {
					const tile = document.createElement("span");

					tile.textContent = cell + " @ " + x + "," + y;
					tile.title = count + " pixels";

					const canvas = document.createElement("canvas");

					canvas.width = canvas.height = 82;

					const side = Math.min(size, Math.max(30, Math.ceil(3 * Math.sqrt(count))));

					const start = (v) => Math.min(size - side, Math.max(0, v - Math.floor(side / 2)));

					canvas
						.getContext("2d")
						.drawImage(
							img,
							(cell % a.columns) * size + start(x),
							Math.floor(cell / a.columns) * size + start(y),
							side,
							side,
							0,
							0,
							82,
							82,
						);
					tile.append(canvas);
					group.append(tile);
				}
			}
		}
	};
}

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

	if (a.report) inspection(el, a);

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
