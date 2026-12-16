import type { Metadata } from "next";
import { personalInfo, siteDescription } from "./config";

// Next.js replaces (not merges) a parent's openGraph and twitter objects, so
// each page spells out the full set.
export function pageMetadata({
  title,
  description = siteDescription,
  path,
}: {
  title: string;
  description?: string;
  path: string;
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: personalInfo.name,
      locale: "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}
