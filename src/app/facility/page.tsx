import type { Metadata } from "next";
import Facilities from "@/components/facility/facilities";
import React from "react";

export const metadata: Metadata = {
  title: "Campus Facilities | Beershiva Sr. Sec. School, Ranikhet",
  description:
    "Explore the library, science laboratories, computer lab, school bus transport, music room, and art room at Beershiva Sr. Sec. School, Ranikhet.",
};

const FacilityPage = () => {
  return (
    <main>
      <Facilities />
    </main>
  );
};

export default FacilityPage;
