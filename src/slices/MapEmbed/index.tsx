import type { Content } from "@prismicio/client";
import type { SliceComponentProps } from "@prismicio/react";

import { linkHref } from "@/components/prismic/link";
import { PrismicHeading } from "@/components/prismic/rich-text";
import { Button } from "@/components/ui/button";
import { Container, Section } from "@/components/ui/layout";
import { LazyMap } from "@/components/ui/lazy-map";
import { Text } from "@/components/ui/typography";

export type MapEmbedProps = SliceComponentProps<Content.MapEmbedSlice>;

/** A Google Maps embed, behind a click-to-load placeholder (see LazyMap). */
export default function MapEmbed({ slice }: MapEmbedProps) {
	const embedUrl = slice.primary.embed_url?.trim();
	const directions = linkHref(slice.primary.directions_link);

	return (
		<Section spacing="sm">
			<Container size="text">
				<PrismicHeading field={slice.primary.title} as="h2" size="h3" />

				{slice.primary.address ? (
					<Text tone="secondary" className="mt-3">
						{slice.primary.address}
					</Text>
				) : null}

				{embedUrl ? (
					<LazyMap
						src={embedUrl}
						title={
							slice.primary.address
								? `Map showing ${slice.primary.address}`
								: "Map"
						}
						className="mt-6"
					/>
				) : null}

				{directions ? (
					<div className="mt-6">
						<Button href={directions} variant="secondary">
							Get directions
						</Button>
					</div>
				) : null}
			</Container>
		</Section>
	);
}
