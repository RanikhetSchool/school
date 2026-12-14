import React from "react";
import Link from "next/link";
import { MapPin, ArrowUpRight } from "lucide-react";

const BRANCHES = [
  {
    name: "Beersheba Senior Secondary School",
    location: "Haldwani",
    logo: "/assets/image/haldwani (1).png",
    href: "https://www.beershebaschool.in/",
  },
  {
    name: "Beersheba Senior Secondary School",
    location: "Almora",
    logo: "/assets/image/haldwani (1).png",
    href: "https://www.beershebaalmora.in/",
  },
  {
    name: "NNDM Beershiva School",
    location: "Ranikhet",
    logo: "/assets/image/BEERSHIBA SCHOOL (2).jpg",
    href: "https://www.beershiva.in/",
  },
  {
    name: "Beershiva School",
    location: "Chaukhutia",
    logo: "/assets/image/BEERSHIBA SCHOOL (2).jpg",
    href: "https://www.beershivachaukhutia.in/",
  },
];

const Branches = () => {
  return (
    <section className="bg-[#EAE2F8] py-16 lg:py-24">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto">
          <div className="w-10 h-1 bg-[#F15A5A] rounded-full mx-auto mb-3" />
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1A1423] tracking-tight">
            Our Branches
          </h2>
          <p className="text-xs sm:text-sm text-[#5A5570] mt-2.5">
            Extending our legacy of quality education across Uttarakhand.
          </p>
        </div>

        {/* 4-Card Grid */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {BRANCHES.map((branch) => (
            <Link
              key={branch.location}
              href={branch.href}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white rounded-2xl p-6 sm:p-8 flex flex-col items-center justify-between text-center shadow-[0_12px_32px_-10px_rgba(43,30,84,0.08)] border border-white hover:-translate-y-1 transition-transform duration-300"
            >
              <div className="flex flex-col items-center">
                <div className="w-16 h-16 rounded-2xl bg-[#F8F6FC] border border-[#EDE9F5] flex items-center justify-center p-2 mb-5">
                  <img
                    src={branch.logo}
                    alt={`${branch.name} ${branch.location}`}
                    className="w-full h-full object-contain rounded-lg"
                  />
                </div>
                <h3 className="text-base sm:text-lg font-extrabold text-[#2B1E54] leading-snug mb-5">
                  {branch.name}
                </h3>
              </div>

              <div className="flex flex-col items-center">
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#F5F2FA] text-[#2B1E54] text-[11px] font-semibold mb-4">
                  <MapPin className="w-3 h-3 text-[#F15A5A]" />
                  <span>{branch.location}</span>
                </span>
                <span className="inline-flex items-center gap-1 text-[11px] font-bold tracking-wider uppercase text-[#F15A5A]">
                  <span>VISIT CAMPUS</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Branches;
