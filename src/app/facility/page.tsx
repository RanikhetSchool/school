import type { Metadata } from "next";
import Facilities from "@/components/facility/facilities";
import React from "react";

export const metadata: Metadata = {
  title: "Campus Facilities",
  description:
    "Explore the library, science laboratories, computer lab, school bus transport, music room, and art room at Beershiva Senior Secondary School, Ranikhet.",
  alternates: { canonical: "/facility" },
};

const FacilityPage = () => {
  return (
    <main>
      <Facilities />
    </main>
  );
};

export default FacilityPage;
