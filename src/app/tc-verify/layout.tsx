import type { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  title: "Transfer Certificate Verification",
  description:
    "Verify the authenticity of Transfer Certificates issued by Beershiva Senior Secondary School, Ranikhet.",
  alternates: { canonical: "/tc-verify" },
};

export default function TcVerifyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
