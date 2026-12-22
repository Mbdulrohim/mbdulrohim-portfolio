import DailyNote from "@/content/notes/verify-production-git-remote-before-release.mdx";
import type { Metadata } from "next";
import type { ComponentType } from "react";
import { notes, noteBySlug } from "@/lib/notes";
import { NoteLayout } from "@/components/note-layout";

// Bodies are imported statically so the bundler can see every note at build
// time. A dynamic import by slug would defeat static export.
import NegotiationFloorPricing from "@/content/notes/negotiation-floor-pricing.mdx";
import GroundingAiInAProductCatalogue from "@/content/notes/grounding-ai-in-a-product-catalogue.mdx";
import ImeiSerialUnitLevelInventory from "@/content/notes/imei-serial-unit-level-inventory.mdx";
import WhatsappReceipts from "@/content/notes/whatsapp-receipts.mdx";
import NativeAndroidIosSharedBackend from "@/content/notes/native-android-ios-shared-backend.mdx";
import QualifyingASolarCustomer from "@/content/notes/qualifying-a-solar-customer.mdx";
import WhatElseShipsWithAMobileApp from "@/content/notes/what-else-ships-with-a-mobile-app.mdx";
import AiNativeHardwareDesign from "@/content/notes/ai-native-hardware-design.mdx";

import RolloutNote0 from "@/content/notes/static-storefront-catalogue-snapshot.mdx";
import RolloutNote1 from "@/content/notes/canonical-urls-static-export.mdx";
import RolloutNote2 from "@/content/notes/json-ld-html-serialization.mdx";
import RolloutNote3 from "@/content/notes/publication-editorial-revision-dates.mdx";
import RolloutNote4 from "@/content/notes/rss-feed-from-content-registry.mdx";
import RolloutNote5 from "@/content/notes/static-note-registry-mdx-bodies.mdx";
import RolloutNote6 from "@/content/notes/anchors-with-client-navigation.mdx";
import RolloutNote7 from "@/content/notes/tenant-scoped-cms-import-identity.mdx";
import RolloutNote8 from "@/content/notes/json-import-attributes-build-chain.mdx";
import RolloutNote9 from "@/content/notes/type-only-imports-content-registries.mdx";

const bodies: Record<string, ComponentType> = {
  "verify-production-git-remote-before-release": DailyNote,
  "static-storefront-catalogue-snapshot": RolloutNote0,
  "canonical-urls-static-export": RolloutNote1,
  "json-ld-html-serialization": RolloutNote2,
  "publication-editorial-revision-dates": RolloutNote3,
  "rss-feed-from-content-registry": RolloutNote4,
  "static-note-registry-mdx-bodies": RolloutNote5,
  "anchors-with-client-navigation": RolloutNote6,
  "tenant-scoped-cms-import-identity": RolloutNote7,
  "json-import-attributes-build-chain": RolloutNote8,
  "type-only-imports-content-registries": RolloutNote9,

  "negotiation-floor-pricing": NegotiationFloorPricing,
  "grounding-ai-in-a-product-catalogue": GroundingAiInAProductCatalogue,
  "imei-serial-unit-level-inventory": ImeiSerialUnitLevelInventory,
  "whatsapp-receipts": WhatsappReceipts,
  "native-android-ios-shared-backend": NativeAndroidIosSharedBackend,
  "qualifying-a-solar-customer": QualifyingASolarCustomer,
  "what-else-ships-with-a-mobile-app": WhatElseShipsWithAMobileApp,
  "ai-native-hardware-design": AiNativeHardwareDesign,
};

export function generateStaticParams() {
  return notes.map((note) => ({ slug: note.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const note = noteBySlug(slug);
  if (!note) return {};

  return {
    title: note.metaTitle ?? note.title,
    description: note.description ?? note.summary,
    alternates: { canonical: `/notes/${note.slug}`, types: { "application/rss+xml": "/notes/rss.xml" } },
    keywords: note.tags,
    openGraph: {
      type: "article",
      images: slug === "verify-production-git-remote-before-release" ? [{ url: "/images/journal/daily/verify-production-git-remote-before-release.svg", width: 1200, height: 630, alt: "Production source evidence diagram" }] : undefined,
      title: note.metaTitle ?? note.title,
      description: note.description ?? note.summary,
      url: `/notes/${note.slug}`,
      publishedTime: note.published,
    },
    twitter: {
      card: "summary_large_image",
      title: note.metaTitle ?? note.title,
      description: note.description ?? note.summary,
    },
  };
}

export default async function NotePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const Body = bodies[slug];

  return (
    <NoteLayout slug={slug}>
      <Body />
    </NoteLayout>
  );
}
