import type { Metadata } from "next";
import About from "@/components/about/about";
import OurDesc from "@/components/about/our-desc";
import Banner from "@/components/banner";
import Branches from "@/components/branches";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Beershiva Senior Secondary School, founded in 1994 in Chilianaula, Ranikhet—our heritage, CBSE affiliation, mission, and vision.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <main>
      <Banner
        source="/assets/image/about-banner.jpg"
        title="About School"
        description="Beershiva - Ranikhet"
      />
      <About />
      <OurDesc />
      <Branches />
    </main>
  );
}
