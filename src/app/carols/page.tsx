import type { Metadata, Viewport } from "next";
import NextImage, { type StaticImageData } from "next/image";

import { HERO_STARS, Sparkle, Twinkles } from "@/components/carols/twinkles";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Container, Section } from "@/components/ui/layout";
import { Heading, Text } from "@/components/ui/typography";

import blanketPhoto from "./blanket.jpg";
import carolsPhoto from "./carols.jpg";
import drinksPhoto from "./drinks.jpg";
import talkPhoto from "./talk.jpg";
import title from "./title.svg";

/**
 * Community Carols, outdoors on the Wellington Estate.
 *
 * A one-off seasonal page, built in code rather than Prismic: its look comes
 * from the printed flyers (red and gold, a lettered title) and none of that
 * fits the standard slices. The page sets `data-theme="carols"`, which swaps
 * every accent token — the nav and footer included — to the flyer palette.
 * See tokens.color.css.
 */

const WHEN = "Sunday 13 December · 5–6pm";
const WHERE = "Sports Cage, Wellington Estate, E2";

/* The cage has no postcode of its own, so both links go to a dropped pin. */
const PIN = "51.533779,-0.053342";
const MAP_EMBED = `https://maps.google.com/maps?q=${PIN}&z=17&output=embed`;
const DIRECTIONS = `https://www.google.com/maps/dir/?api=1&destination=${PIN}`;

export const metadata: Metadata = {
	title: "Community Carols",
	description:
		"Outdoor community carols on the Wellington Estate, E2. Sunday 13 December, 5–6pm. Carol singing, non-alcoholic mulled drinks, mince pies and a short Bible talk. All are welcome.",
	alternates: { canonical: "/carols" },
	/* Set in full: Next replaces the layout's openGraph and twitter objects
	   rather than merging them. The image comes from opengraph-image.tsx. */
	openGraph: {
		type: "website",
		locale: "en_GB",
		siteName: "Victoria Park Community Church",
		url: "/carols",
		title: "Community Carols · Sunday 13 December",
		description:
			"Outdoor carols on the Wellington Estate, E2. 5–6pm. Mulled drinks, mince pies and a short Bible talk. All are welcome.",
	},
	twitter: {
		card: "summary_large_image",
		title: "Community Carols · Sunday 13 December",
		description:
			"Outdoor carols on the Wellington Estate, E2. 5–6pm. All are welcome.",
	},
};

export const viewport: Viewport = {
	themeColor: "#8E1B1D", // design-tokens-ignore — required literal, no CSS context
};

interface Highlight {
	title: string;
	body: string;
	photo: StaticImageData;
	alt: string;
	/** Where to hold the crop when the card is narrower than the photo. */
	focus?: string;
}

const HIGHLIGHTS: Highlight[] = [
	{
		title: "Carol singing",
		body: "The carols you know and love, sung together in the open air.",
		photo: carolsPhoto,
		alt: "An open carol book beside silver baubles",
	},
	{
		title: "Mulled drinks & mince pies",
		body: "Warm, spiced and non-alcoholic, to keep the cold out.",
		photo: drinksPhoto,
		alt: "Rows of paper cups filled with mulled drink",
	},
	{
		title: "A short Bible talk",
		body: "A few minutes on what Christmas is really about.",
		photo: talkPhoto,
		alt: "A speaker giving a talk at a microphone",
		focus: "object-[60%_30%]",
	},
	{
		title: "Bring a blanket!",
		body: "We’re outside in December, so wrap up warm and bring something to sit on.",
		photo: blanketPhoto,
		alt: "Close-up of a woollen tartan blanket",
	},
];

export default function CarolsPage() {
	return (
		<main id="main" data-theme="carols">
			{/* Hero */}
			<section className="relative overflow-hidden bg-carols-red section-y-lg text-ink-inverse">
				<Twinkles stars={HERO_STARS} />
				<Container className="relative flex flex-col items-center gap-6 text-center sm:gap-8">
					<Text tone="inverse" weight="bold">
						{WHEN}
					</Text>
					<h1 className="w-full max-w-180">
						<NextImage
							src={title}
							alt="Outdoor Community Carols"
							priority
							unoptimized
							className="h-auto w-full"
						/>
					</h1>
					<div className="flex flex-wrap justify-center gap-3">
						<Button
							href="#directions"
							size="lg"
							className="bg-surface text-carols-red hover:bg-surface-sunken active:bg-surface-sunken"
						>
							<Icon name="pin" className="size-5" />
							Get directions
						</Button>
						<Button
							href="#whats-happening"
							variant="inverse"
							size="lg"
							className="border-ink-inverse"
						>
							What’s happening
						</Button>
					</div>
				</Container>
			</section>

			{/* What to expect */}
			<Section
				id="whats-happening"
				spacing="lg"
				className="max-xs:bg-surface-inverse max-xs:text-ink-inverse"
			>
				<Container className="grid items-start gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] md:gap-16">
					<div className="flex flex-col gap-5">
						<Heading
							as="h2"
							size="h1"
							className="max-xs:text-ink-inverse"
						>
							An hour of carols, outdoors
						</Heading>
						<Text
							size="lg"
							tone="secondary"
							className="max-xs:text-ink-inverse/75"
						>
							Come as you are, bring friends and family, and sing
							in Christmas with your neighbours.
						</Text>
					</div>

					{/* Phones: a plain list on black (the whole section goes
					    dark). The photos only earn their space two to a row. */}
					<ul className="flex flex-col gap-6 xs:hidden">
						{HIGHLIGHTS.map((item) => (
							<li
								key={item.title}
								className="flex items-start gap-3.5"
							>
								<Sparkle className="mt-1 size-4.5 shrink-0 text-carols-gold" />
								<div className="flex flex-col gap-1">
									<Heading as="h3" size="h4" tone="inverse">
										{item.title}
									</Heading>
									<Text tone="inverse" className="opacity-80">
										{item.body}
									</Text>
								</div>
							</li>
						))}
					</ul>

					<ul className="hidden grid-cols-2 gap-4 xs:grid">
						{HIGHLIGHTS.map((item) => (
							<li
								key={item.title}
								className="relative isolate flex min-h-80 flex-col justify-end overflow-hidden rounded-lg bg-surface-inverse text-ink-inverse"
							>
								<NextImage
									src={item.photo}
									alt={item.alt}
									fill
									placeholder="blur"
									sizes="(min-width: 1150px) 380px, (min-width: 500px) 50vw, 100vw"
									className={`-z-10 object-cover ${item.focus ?? ""}`}
								/>
								<div className="flex flex-col gap-2 bg-linear-to-t from-surface-inverse/90 via-surface-inverse/60 to-transparent p-7 pt-24">
									<Heading as="h3" size="h4" tone="inverse">
										{item.title}
									</Heading>
									<Text tone="inverse" className="opacity-90">
										{item.body}
									</Text>
								</div>
							</li>
						))}
					</ul>
				</Container>
			</Section>

			{/* Directions */}
			<Section id="directions" tone="sunken" spacing="lg">
				<Container className="grid items-start gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] md:gap-16">
					<div className="flex flex-col gap-6">
						<Heading as="h2">Find the Sports Cage</Heading>

						<dl className="flex flex-col gap-5">
							<div className="flex flex-col gap-1">
								<Text
									as="dt"
									size="sm"
									tone="muted"
									weight="bold"
								>
									Where
								</Text>
								<Text as="dd" weight="bold">
									Sports Cage, Wellington Estate, London E2
								</Text>
							</div>
							<div className="flex flex-col gap-1">
								<Text
									as="dt"
									size="sm"
									tone="muted"
									weight="bold"
								>
									When
								</Text>
								<Text as="dd">Sunday 13 December, 5–6pm</Text>
							</div>
							<div className="flex flex-col gap-1">
								<Text
									as="dt"
									size="sm"
									tone="muted"
									weight="bold"
								>
									Nearest station
								</Text>
								<Text as="dd">
									Cambridge Heath (Overground). Walk east
									along Bishops Way, then up Mowlem Street
									into the estate.
								</Text>
							</div>
							<div className="flex flex-col gap-1">
								<Text
									as="dt"
									size="sm"
									tone="muted"
									weight="bold"
								>
									From Victoria Park
								</Text>
								<Text as="dd">
									Head west along the canal towpath and come
									off at Mowlem Street.
								</Text>
							</div>
						</dl>

						<div>
							<Button href={DIRECTIONS} size="lg">
								<Icon name="pin" className="size-5" />
								Open in Google Maps
							</Button>
						</div>
					</div>

					<div className="aspect-[16/10] overflow-hidden rounded-lg border border-line bg-surface-raised">
						<iframe
							src={MAP_EMBED}
							title="Map showing the Sports Cage, Wellington Estate"
							referrerPolicy="no-referrer-when-downgrade"
							className="h-full w-full border-0"
						/>
					</div>
				</Container>
			</Section>

			{/* Closing band */}
			<section className="bg-carols-red section-y text-ink-inverse">
				<Container className="flex flex-wrap items-center justify-between gap-x-10 gap-y-5">
					<div className="flex flex-col gap-1.5">
						<Heading as="h2" size="h3" tone="inverse">
							See you on Sunday 13 December
						</Heading>
						<Text tone="inverse" className="opacity-85">
							5–6pm · {WHERE} · All are welcome
						</Text>
					</div>
					<Button
						href="#directions"
						size="lg"
						className="bg-surface text-carols-red hover:bg-surface-sunken active:bg-surface-sunken"
					>
						<Icon name="pin" className="size-5" />
						Get directions
					</Button>
				</Container>
			</section>
		</main>
	);
}
