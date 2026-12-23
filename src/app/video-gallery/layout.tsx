import type { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  title: "Video Gallery",
  description:
    "Watch campus events, student performances, and school highlights from Beershiva Senior Secondary School, Ranikhet.",
  alternates: { canonical: "/video-gallery" },
};

export default function VideoGalleryLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
