/**
 * Generates the extension icons (src/img/icon/<size>[_beta|_dev].png) from src/img/icon/driftwood.svg.
 * The SVG uses {{BG_TOP}} / {{BG_BOTTOM}} placeholders so each channel gets its own background color.
 *
 * Usage: bun run icons
 */
import { Resvg } from "@resvg/resvg-js";

const ICON_DIR = "./src/img/icon";
const SIZES = [64, 128, 256, 512];

const VARIANTS = {
	"": { top: "#2a8f9a", bottom: "#155e6b" },
	_beta: { top: "#7a5bd6", bottom: "#4b3399" },
	_dev: { top: "#e0873a", bottom: "#b55a1c" },
} as const;

const template = await Bun.file(`${ICON_DIR}/driftwood.svg`).text();

for (const [suffix, colors] of Object.entries(VARIANTS)) {
	const svg = template
		.replaceAll("{{BG_TOP}}", colors.top)
		.replaceAll("{{BG_BOTTOM}}", colors.bottom);

	for (const size of SIZES) {
		const png = new Resvg(svg, { fitTo: { mode: "width", value: size } }).render().asPng();
		await Bun.write(`${ICON_DIR}/${size}${suffix}.png`, png);
		console.log(`wrote ${size}${suffix}.png`);
	}
}
