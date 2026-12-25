import { encoder } from "./animation.mjs";

const sharp = encoder();

await sharp({ create: { width: 1, height: 1, channels: 4, background: "#0000" } })
	.webp()
	.toBuffer();
console.log("WebP encoder ready");
