import type { Metadata } from "next";
import Topper from "@/components/toppers/topper";
import { server_query_function } from "@/lib/graphql";
import React from "react";

export const metadata: Metadata = {
  title: "Board Toppers",
  description:
    "Celebrate the academic achievements of Class 10th and Class 12th board toppers at Beershiva Senior Secondary School, Ranikhet.",
  alternates: { canonical: "/toppers" },
};

interface ToppersQueryResponse {
  homes?: {
    toppers?: TopperType[];
    classXTopperHeading?: string;
    classXTopperDesc?: string;
    classXiiTopperHeading?: string;
    classXiiTopperDesc?: string;
  }[];
}

const TOPPERS_QUERY = `
  query ToppersPageQuery {
    homes {
      toppers {
        class
        id
        topperDetails(first: 100) {
          id
          name
          percentage
          subject
          topperImage {
            url
          }
        }
      }
      classXTopperHeading
      classXTopperDesc
      classXiiTopperHeading
      classXiiTopperDesc
    }
  }
`;

const ToppersPage = async () => {
  let homeData: NonNullable<ToppersQueryResponse["homes"]>[number] | undefined;

  try {
    const response = (await server_query_function(
      TOPPERS_QUERY
    )) as ToppersQueryResponse;
    homeData = response?.homes?.[0];
  } catch (error) {
    console.error("Failed to load toppers:", error);
  }

  const topperGroups = homeData?.toppers ?? [];
  const class10Group =
    topperGroups.find((group) => group.class?.trim() === "10") ??
    topperGroups[0];
  const class12Group =
    topperGroups.find((group) => group.class?.trim() === "12") ??
    topperGroups[1];

  return (
    <main>
      <Topper
        class10Toppers={class10Group?.topperDetails ?? []}
        class12Toppers={class12Group?.topperDetails ?? []}
        class10Heading={homeData?.classXTopperHeading}
        class10Desc={homeData?.classXTopperDesc}
        class12Heading={homeData?.classXiiTopperHeading}
        class12Desc={homeData?.classXiiTopperDesc}
      />
    </main>
  );
};

export default ToppersPage;
