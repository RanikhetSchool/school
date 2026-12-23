import type { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  title: "Photo Gallery",
  description:
    "View campus life, academic events, sports, and student activities in the photo gallery of Beershiva Senior Secondary School, Ranikhet.",
  alternates: { canonical: "/image-gallery" },
};

export default function ImageGalleryLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
