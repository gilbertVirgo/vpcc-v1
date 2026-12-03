import { cn } from "@/lib/cn";

/** [left %, top %, size px, gold?] */
type Star = [number, number, number, boolean];

/* Edges only, so nothing twinkles behind the title or the buttons. */
export const HERO_STARS: Star[] = [
	[6, 18, 14, true],
	[12, 68, 10, false],
	[19, 36, 7, true],
	[27, 86, 8, false],
	[70, 9, 8, false],
	[84, 24, 12, false],
	[91, 56, 16, true],
	[78, 80, 9, true],
];

export const ADVERT_STARS: Star[] = [
	[88, 12, 14, true],
	[94, 38, 8, false],
	[82, 62, 7, false],
	[90, 84, 11, true],
	[60, 8, 6, false],
];

const SPARKLE =
	"M12 0C12.6 7.4 16.6 11.4 24 12C16.6 12.6 12.6 16.6 12 24C11.4 16.6 7.4 12.6 0 12C7.4 11.4 11.4 7.4 12 0Z";

/**
 * Small gold and white sparkles that fade in and out on the red carols
 * panels. Fill the nearest positioned ancestor; give the content above them
 * `relative` so it paints on top.
 *
 * The one looping animation on the site (motion rule 4), asked for by design.
 * It animates opacity on SVG paths, which Safari repaints in place rather
 * than promoting to compositing layers, and `motion-safe:` turns it off for
 * reduced motion. Stars sit at 0.3 when still.
 */
export function Twinkles({ stars }: { stars: Star[] }) {
	return (
		<div
			aria-hidden="true"
			className="pointer-events-none absolute inset-0"
		>
			{stars.map(([x, y, size, gold], i) => {
				const duration = 2.6 + ((i * 0.37) % 1.8);
				return (
					<svg
						key={i}
						viewBox="0 0 24 24"
						width={size}
						height={size}
						className={cn(
							"absolute",
							gold ? "text-carols-gold" : "text-ink-inverse",
						)}
						style={{ left: `${x}%`, top: `${y}%` }}
					>
						<path
							d={SPARKLE}
							fill="currentColor"
							className="opacity-30 motion-safe:animate-twinkle"
							style={{
								animationDuration: `${duration}s`,
								animationDelay: `${-((i * 0.9) % duration)}s`,
							}}
						/>
					</svg>
				);
			})}
		</div>
	);
}

/** One still sparkle, coloured by `text-*`. */
export function Sparkle({ className }: { className?: string }) {
	return (
		<svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
			<path d={SPARKLE} fill="currentColor" />
		</svg>
	);
}
