import type { Metadata } from "next";
import Banner from "@/components/banner";
import ContactUsCard from "@/components/contact-us/contact-us-card";
import React from "react";

export const metadata: Metadata = {
  title: "Contact & Admissions Enquiry",
  description:
    "Contact Beershiva Senior Secondary School in Chilianaula, Ranikhet for admissions enquiries, campus visits, and parent support.",
  alternates: { canonical: "/contact-us" },
};

const ContactUsPage = () => {
  return (
    <main>
      <Banner
        source="/assets/image/aboutImage.jpg"
        title="Contact Us"
        description="Beershiva - Ranikhet"
      />
      <ContactUsCard />
      <div className="w-full">
        <iframe
          title="Beershiva Senior Secondary School, Chilianaula, Ranikhet Map"
          width="100%"
          height="400"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="border-0 w-full block"
          src="https://maps.google.com/maps?width=100%25&amp;height=400&amp;hl=en&amp;q=Beershiva%20Senior%20Secondary%20School,%20Chilianaula,%20Ranikhet,%20Uttarakhand&amp;t=&amp;z=14&amp;ie=UTF8&amp;iwloc=B&amp;output=embed"
        />
      </div>
    </main>
  );
};

export default ContactUsPage;
