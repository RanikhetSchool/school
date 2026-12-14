import { poppins } from "@/utils/font";
import { Mail, MapPin, Phone, ArrowRight } from "lucide-react";
import Link from "next/link";
import React from "react";

const TopHeader = () => {
  return (
    <div
      className={`${poppins.className} bg-[#2B1A4A] text-white py-2 px-4 lg:px-10 text-xs font-medium`}
    >
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row justify-between items-center gap-2">
        <div className="flex flex-wrap justify-center lg:justify-start items-center gap-4 lg:gap-6">
          <a
            href="mailto:beershivaschool@gmail.com"
            className="flex items-center gap-2 hover:text-[#FF7A7A] transition-colors"
          >
            <Mail className="w-3.5 h-3.5 text-[#FF7A7A] shrink-0" />
            <span>beershivaschool@gmail.com</span>
          </a>
          <a
            href="tel:+916396569566"
            className="flex items-center gap-2 hover:text-[#FF7A7A] transition-colors"
          >
            <Phone className="w-3.5 h-3.5 text-[#FF7A7A] shrink-0" />
            <span>6396569566, +91-7668135535, 05966-220928</span>
          </a>
        </div>

        <div className="hidden lg:flex items-center gap-4">
          <div className="flex items-center gap-1.5 text-white/90">
            <MapPin className="w-3.5 h-3.5 text-[#FF7A7A] shrink-0" />
            <span>Ranikhet, Uttarakhand</span>
          </div>
          <span className="text-white/30">|</span>
          <Link
            href="/registeration"
            className="inline-flex items-center gap-1.5 bg-[#E85050] hover:bg-[#d63e3e] text-white text-[11px] font-semibold uppercase tracking-wider px-3.5 py-1 rounded-full transition-colors"
          >
            <span>Online Registration</span>
            <ArrowRight className="w-3 h-3" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default TopHeader;
