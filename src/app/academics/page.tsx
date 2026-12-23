
import type { Metadata } from "next";
import Sessions from "@/components/academics/sessions";
import Uniform from "@/components/academics/uniform";
import Banner from "@/components/banner";
import React from "react";
import ToppersResult from "../../components/home/toppers-result";

export const metadata: Metadata = {
  title: "Academics & Curriculum",
  description:
    "Explore CBSE curriculum from Nursery to Class XII (Science, Commerce & Humanities), board toppers, and uniform details at Beershiva School, Ranikhet.",
  alternates: { canonical: "/academics" },
};

const AcademicsPage = () => {
  return (
    <main>
      <Banner
        title="Academics"
        description="Beershiva - Ranikhet"
        source="/assets/image/academics-banner.jpg"
      />
      <ToppersResult />
      <Sessions />
      <Uniform />
    </main>
  );
};

export default AcademicsPage;
