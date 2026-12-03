import NextImage from "next/image";
import NextLink from "next/link";

import carolsPhoto from "@/app/carols/carols.jpg";
import title from "@/app/carols/title.svg";
import { ADVERT_STARS, Twinkles } from "@/components/carols/twinkles";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/layout";
import { Text } from "@/components/ui/typography";

/*
 * Promotion for the /carols page: a strip under the nav on every page, and a
 * card on the home page. Both come down by themselves once the carols finish
 * (6pm on 13 December; London is on GMT then, so the UTC hour is the same).
 * Pages revalidate hourly, so they go within the hour after.
 */
const ENDS_AT = Date.parse("2026-12-13T18:00:00Z");

export function isCarolsPromoOn(now: number): boolean {
	return now < ENDS_AT;
}

/**
 * The site-wide strip. Hidden on /carols itself, where it would only link to
 * the page the reader is already on — keyed off the page's theme marker, so
 * the layout needs no idea which route it is rendering.
 */
export function CarolsBanner({ now }: { now: number }) {
	if (!isCarolsPromoOn(now)) return null;

	return (
		<aside
			aria-label="Community Carols"
			className="bg-carols-red text-ink-inverse [:root:has([data-theme=carols])_&]:hidden"
		>
			<Container>
				<NextLink
					href="/carols"
					className="flex items-center justify-center gap-2.5 py-2.5 text-center text-body-sm"
				>
					<span aria-hidden="true" className="text-carols-gold">
						★
					</span>
					<span>
						<strong className="font-bold">Community Carols</strong>
						<span className="hidden xs:inline">
							{" "}
							· Sunday 13 December, 5–6pm · Wellington Estate, E2
						</span>
						<span className="xs:hidden"> · Sun 13 Dec, 5pm</span>
					</span>
					<span className="whitespace-nowrap underline decoration-carols-gold underline-offset-3">
						Find out more
					</span>
				</NextLink>
			</Container>
		</aside>
	);
}

/** The home page card: the hymn book photo beside a red panel. */
export function CarolsAdvert({ now }: { now: number }) {
	if (!isCarolsPromoOn(now)) return null;

	return (
		<section aria-label="Community Carols" className="section-y-sm">
			<Container>
				<div className="flex flex-wrap overflow-hidden rounded-lg bg-carols-red text-ink-inverse">
					<div className="relative min-h-75 min-w-0 flex-[1_1_22rem]">
						<NextImage
							src={carolsPhoto}
							alt="An open carol book beside silver baubles"
							fill
							placeholder="blur"
							sizes="(min-width: 750px) 50vw, 100vw"
							className="object-cover"
						/>
					</div>
					<div className="relative flex min-w-0 flex-[1_1_26rem] flex-col justify-center gap-4 p-7 sm:p-14 [&>*:not(:first-child)]:relative">
						<Twinkles stars={ADVERT_STARS} />
						<h2 className="w-full max-w-105">
							<NextImage
								src={title}
								alt="Outdoor Community Carols"
								unoptimized
								className="h-auto w-full"
							/>
						</h2>
						<Text tone="inverse" className="max-w-120 opacity-85">
							Carol singing, warm mulled drinks, mince pies and a
							short Bible talk. All are welcome.
						</Text>
						<div className="mt-1">
							<Button
								href="/carols"
								size="lg"
								className="bg-surface text-carols-red hover:bg-surface-sunken active:bg-surface-sunken"
							>
								Find out more
							</Button>
						</div>
					</div>
				</div>
			</Container>
		</section>
	);
}
