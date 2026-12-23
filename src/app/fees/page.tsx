import type { Metadata } from "next";
import AccountDetails from "@/components/academics/account-details";
import Banner from "@/components/banner";
import React from "react";

export const metadata: Metadata = {
  title: "Fee & Bank Account Details",
  description:
    "Official bank account and fee payment verification instructions for Beershiva Senior Secondary School, Chilianaula, Ranikhet.",
  alternates: { canonical: "/fees" },
};

const FeesPage = () => {
  return (
    <main>
      <Banner
        source="/assets/image/aboutImage.jpg"
        title="Fee & Payment Details"
        description="Beershiva - Ranikhet"
      />
      <AccountDetails />
    </main>
  );
};

export default FeesPage;
