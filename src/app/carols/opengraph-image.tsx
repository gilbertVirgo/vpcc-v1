import { readFile } from "node:fs/promises";
import { join } from "node:path";

import { ImageResponse } from "next/og";

/*
 * The link preview for /carols on WhatsApp, iMessage, Facebook and the rest.
 *
 * 1200×630 is the size every platform takes as a large card. WhatsApp crops
 * small previews to a centred square, so the title and date sit in the
 * middle. Rendered once at build time, so the raw colours below have no
 * stylesheet to come from.
 */

export const alt =
	"Outdoor Community Carols. Sunday 13 December, 5–6pm, Wellington Estate, E2.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const RED = "#8E1B1D"; // design-tokens-ignore — rendered to PNG, no CSS context
const GOLD = "#E0B043"; // design-tokens-ignore — rendered to PNG, no CSS context
const WHITE = "#FFFFFF"; // design-tokens-ignore — rendered to PNG, no CSS context

const SPARKLE =
	"M12 0C12.6 7.4 16.6 11.4 24 12C16.6 12.6 12.6 16.6 12 24C11.4 16.6 7.4 12.6 0 12C7.4 11.4 11.4 7.4 12 0Z";

/** [left px, top px, size px, gold?] — edges only, clear of the title. */
const STARS: [number, number, number, boolean][] = [
	[90, 110, 30, true],
	[160, 430, 20, false],
	[250, 230, 14, true],
	[330, 540, 16, false],
	[840, 60, 16, false],
	[1010, 150, 24, false],
	[1080, 360, 34, true],
	[950, 520, 18, true],
];

export default async function Image() {
	const svg = await readFile(join(process.cwd(), "src/app/carols/title.svg"));
	const title = `data:image/svg+xml;base64,${svg.toString("base64")}`;

	return new ImageResponse(
		<div
			style={{
				width: "100%",
				height: "100%",
				display: "flex",
				flexDirection: "column",
				alignItems: "center",
				justifyContent: "center",
				gap: 36,
				background: RED,
				color: WHITE,
				position: "relative",
			}}
		>
			{STARS.map(([left, top, px, gold], i) => (
				<svg
					key={i}
					viewBox="0 0 24 24"
					width={px}
					height={px}
					style={{ position: "absolute", left, top }}
				>
					<path
						d={SPARKLE}
						fill={gold ? GOLD : WHITE}
						opacity={0.7}
					/>
				</svg>
			))}
			<img src={title} width={620} height={330} alt="" />
			<div style={{ fontSize: 40, fontWeight: 700 }}>
				Sunday 13 December · 5–6pm · Wellington Estate, E2
			</div>
		</div>,
		size,
	);
}
