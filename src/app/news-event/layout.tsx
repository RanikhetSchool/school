import type { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  title: "News & Events",
  description:
    "Latest school news, announcements, and campus events at Beershiva Senior Secondary School, Chilianaula, Ranikhet.",
  alternates: { canonical: "/news-event" },
};

export default function NewsEventLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
