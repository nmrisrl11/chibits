import sharp from "sharp";

// Preserve existing immutable previews that were encoded with the original filter.
export async function resizePreview(bytes, width, height, key) {
	const source = sharp(bytes);

	if (!/^chibits\/v1\/previews-192\/(chibi|byte|mochi|sprout|codi|claudie)\//.test(key)) {
		return source.resize(width, height, { fit: "fill" });
	}

	const pixels = await source
		.ensureAlpha()
		.resize(width, height, { fit: "fill", kernel: "linear" })
		.raw()
		.toBuffer();

	// Drop isolated resizing residue without using color to identify white artwork.
	for (let offset = 3; offset < pixels.length; offset += 4) {
		if (!pixels[offset] || pixels[offset] >= 100) continue;

		let supported = false;

		for (let y = -2; y <= 2 && !supported; y++) {
			for (let x = -2; x <= 2; x++) {
				if (pixels[offset + 4 * (y * width + x)] > 140) {
					supported = true;
					break;
				}
			}
		}

		if (!supported) pixels[offset] = 0;
	}

	return sharp(pixels, { raw: { width, height, channels: 4 } });
}
