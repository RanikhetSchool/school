import type { Metadata } from "next";
import Banner from "@/components/banner";
import Heading3 from "@/components/heading3";
import { Button } from "@/components/ui/button";
import { server_query_function } from "@/lib/graphql";
import Link from "next/link";
import React from "react";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Mandatory Public Disclosure",
  description:
    "CBSE Mandatory Public Disclosure documents and compliance records for Beershiva Senior Secondary School, Chilianaula, Ranikhet.",
  alternates: { canonical: "/disclosure" },
};

interface HygraphDisclosureRecord {
  id: string;
  title?: string[];
  url?: string[];
}

const DISCLOSURE_QUERY = `
  query DisclosureQuery {
    disclosures(first: 100) {
      id
      title
      url
    }
  }
`;

const DisclosurePage = async () => {
  let items: { key: string; title: string; url: string }[] = [];

  try {
    const response = (await server_query_function(DISCLOSURE_QUERY)) as {
      disclosures?: HygraphDisclosureRecord[];
    };

    items = (response?.disclosures ?? []).flatMap((record) => {
      const titles = record.title ?? [];
      const urls = record.url ?? [];
      return titles
        .map((title, idx) => ({
          key: `${record.id}-${idx}`,
          title: title?.trim() || "Disclosure Document",
          url: urls[idx] ?? "",
        }))
        .filter((entry) => Boolean(entry.url));
    });
  } catch (error) {
    console.error("Failed to fetch disclosures:", error);
  }

  return (
    <main>
      <Banner
        source="/assets/image/aboutImage.jpg"
        title="Disclosure"
        description="Beershiva - Ranikhet"
      />

      <section className="container p-5 lg:p-10">
        <Heading3 title="Mandatory Disclosure" />
        <div className="lg:p-10">
          <div className="max-w-4xl mx-auto overflow-x-auto">
            {items.length === 0 ? (
              <div className="my-10 rounded-2xl border border-[#F0ECF8] bg-[#FAF8FD] p-8 text-center text-sm text-[#5A5570]">
                CBSE Mandatory Public Disclosure documents are currently being
                updated. Please contact the school office at{" "}
                <a
                  href="mailto:beershivaschool@gmail.com"
                  className="font-semibold text-[#3B2565] underline"
                >
                  beershivaschool@gmail.com
                </a>{" "}
                for official copies.
              </div>
            ) : (
              <table className="w-full my-10 text-[#3B2565] border-collapse">
                <tbody>
                  {items.map((doc) => (
                    <tr key={doc.key} className="border-2 border-[#3B2565]">
                      <td className="text-lg lg:text-xl font-semibold py-3 px-5">
                        {doc.title}
                      </td>
                      <td className="border-l-2 border-[#3B2565] py-3 px-5 flex justify-center items-center">
                        <Link
                          href={doc.url}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <Button type="button">View Details</Button>
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </section>
    </main>
  );
};

export default DisclosurePage;
