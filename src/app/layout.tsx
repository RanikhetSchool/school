import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/header";
import { latto } from "@/utils/font";
import TopHeader from "@/components/top-header";
import Marque from "@/components/marque";
import Footer from "@/components/footer";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export const metadata: Metadata = {
  metadataBase: new URL("https://www.beershiva.in"),
  title: {
    default: "Beershiva Senior Secondary School, Ranikhet | CBSE School",
    template: "%s | Beershiva Senior Secondary School, Ranikhet",
  },
  description:
    "Explore Beershiva Senior Secondary School in Chilianaula, Ranikhet: CBSE academics, three senior streams, campus facilities and admission enquiries.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://www.beershiva.in",
    siteName: "Beershiva Senior Secondary School, Ranikhet",
    title: "Beershiva Senior Secondary School, Ranikhet | CBSE School",
    description:
      "Explore Beershiva Senior Secondary School in Chilianaula, Ranikhet: CBSE academics, three senior streams, campus facilities and admission enquiries.",
  },
};

const SCHOOL_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "School",
  name: "Beershiva Senior Secondary School, Ranikhet",
  alternateName: "NNDM Beershiva Public School",
  url: "https://www.beershiva.in",
  logo: "https://www.beershiva.in/assets/image/logo-1.jpg",
  foundingDate: "1994",
  telephone: ["+91-6396569566", "+91-7668135535", "05966-220928"],
  email: "beershivaschool@gmail.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Chilianaula",
    addressLocality: "Ranikhet",
    addressRegion: "Uttarakhand",
    addressCountry: "IN",
  },
  sameAs: [
    "https://www.instagram.com/beershiva_ranikhet?igsh=MW1hbHltenJuZ2tlZA==",
    "https://www.facebook.com/nndmbeershivaschoolranikhet?mibextid=ZbWKwL",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${latto.className} bg-white overflow-x-hidden`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(SCHOOL_JSON_LD) }}
        />
        <TopHeader />
        <Header />
        <Marque />
        {children}
        <Footer />
      </body>
    </html>
  );
}
