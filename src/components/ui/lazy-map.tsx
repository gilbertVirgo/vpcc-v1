"use client";

import { useState } from "react";

import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/cn";

export interface LazyMapProps {
	/** A Google Maps embed URL. */
	src: string;
	/** Names the map for screen readers once it loads. */
	title: string;
	className?: string;
}

/**
 * A Google Maps embed, behind a click-to-load placeholder.
 *
 * Loading the iframe eagerly would pull in a large third-party bundle and set
 * Google cookies on every visitor, including those who never look at the map.
 * Waiting for an explicit click keeps both off the page until they are wanted.
 */
export function LazyMap({ src, title, className }: LazyMapProps) {
	const [loaded, setLoaded] = useState(false);

	return (
		<div
			className={cn(
				"aspect-[16/9] overflow-hidden rounded-lg border border-line bg-surface-sunken",
				className,
			)}
		>
			{loaded ? (
				<iframe
					src={src}
					title={title}
					loading="lazy"
					referrerPolicy="no-referrer-when-downgrade"
					className="h-full w-full border-0"
				/>
			) : (
				<button
					type="button"
					onClick={() => setLoaded(true)}
					className="flex h-full w-full flex-col items-center justify-center gap-3 text-ink-muted transition-colors duration-fast ease-standard hover:text-ink"
				>
					<Icon name="pin" className="size-8" />
					<span className="text-body-sm">Load the map</span>
					<span className="text-caption">
						Loads Google Maps and sets its cookies
					</span>
				</button>
			)}
		</div>
	);
}
