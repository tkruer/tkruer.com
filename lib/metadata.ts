import type { Metadata } from "next";
import { personalInfo, siteDescription } from "./config";

// Next.js replaces (not merges) a parent's openGraph and twitter objects, and
// a page that sets them loses the root opengraph-image, so each page spells
// out the full set, images included.
const ogImage = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: `${personalInfo.name}, ${personalInfo.title}`,
};

export function pageMetadata({
  title,
  description = siteDescription,
  path,
}: {
  title: string;
  description?: string;
  path: string;
}): Metadata {
  const fullTitle = `${title} | ${personalInfo.name}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: fullTitle,
      description,
      url: path,
      siteName: personalInfo.name,
      locale: "en_US",
      type: "website",
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [{ ...ogImage, url: "/twitter-image" }],
    },
  };
}
