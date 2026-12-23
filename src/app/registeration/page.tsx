import type { Metadata } from "next";
import RegisterationForm from "@/components/registeration/registeration-form";
import React from "react";

export const metadata: Metadata = {
  title: "Admission Registration",
  description:
    "Submit an online admission registration form for Session 2026–2027 (Nursery to Class XII) at Beershiva Senior Secondary School, Ranikhet.",
  alternates: { canonical: "/registeration" },
};

const RegisterationPage = () => {
  return (
    <main>
      <RegisterationForm />
    </main>
  );
};

export default RegisterationPage;
