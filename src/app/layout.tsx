import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/header";
import { latto, poppins } from "@/utils/font";
import TopHeader from "@/components/top-header";
import Marque from "@/components/marque";
import Footer from "@/components/footer";
import Link from "next/link";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export const metadata: Metadata = {
  title: "Beershiva Sr Sec School Ranikhet - Premier Education",
  description:
    "Beershiva Sr Sec School in Ranikhet offers top-tier education and modern facilities. Enroll now for exceptional learning!",
  keywords:
    "Beershiva school, Beershiva school, Boarding school, Montessori school, Military school, Elementary schools near me, Boarding schools near me, Play school near me, Kindergarten, High schools near me, Private school, International school, CBSE schools near me, Canadian international school, Primary schools near me, Middle school, Primary school, Sacred heart, Kendriya Vidyalaya, Unschool, School admissions, Best school near me , Best school in ranikhet , Best school in uttarakhand , Best school in nainital , Best school in almora , Best school in bageshwar , Best school in pithoragarh , Best school in champawat , Best school in rudraprayag , Best school in chamoli , Best school in dehradun , Best school in haridwar , Best school in pauri garhwal , Best school in tehri garhwal , Best school in udham singh nagar , Best school in nainital , Best school in almora , Best school in bageshwar , Best school in pithoragarh , Best school in champawat , Best school in rudraprayag , Best school in chamoli , Best school in dehradun , Best school in haridwar , Best school in pauri garhwal , Best school in tehri garhwal , Best school in udham singh nagar , Best school in nainital , Best school in almora , Best school in bageshwar , Best school in pithoragarh , Best school in champawat , Best school in rudraprayag , Best school in chamoli , Best school in dehradun , Best school in haridwar , Best school in pauri garhwal , Best school in tehri garhwal , Best school in udham singh nagar , Best school in nainital , Best school in almora , Best school in bageshwar , Best school in pithoragarh , Best school in champawat , Best school in rudraprayag , Best school in chamoli , Best school in dehradun , Best school in haridwar , Best school in pauri garhwal , Best school in tehri garhwal , Best school in udham singh nagar , Best school in nainital , Best school in almora , Best school in bageshwar , Best school in pithoragarh , Best school in champawat , Best school in rudraprayag , Best school in chamoli , Best school in dehradun , Best school in haridwar , Best school in pauri garhwal , Best school in tehri garhwal , Best school in udham singh nagar , Best school in nainital , Best school in almora , Best school in bageshwar , Best school in pithoragarh ,",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${latto.className} bg-white overflow-x-hidden`}>
        <TopHeader />
        <Header />
        <Marque />
        {children}
        <Footer />
        <div className="p-5">
          <p className={`${poppins.className} text-center font-medium`}>
            @Copyright 2024 All Rights Reserved
          </p>
          <p className={`${poppins.className} text-center font-medium`}>
            <Link href={"https://preettech.com/"}>Developed by Preet Tech</Link>
          </p>
        </div>
      </body>
    </html>
  );
}
