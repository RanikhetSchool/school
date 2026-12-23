import { poppins } from "@/utils/font";
import Link from "next/link";
import React from "react";
import MobileNav from "./mobile-nav";
import Nav from "./nav";

const Header = () => {
  return (
    <header
      className={`${poppins.className} sticky top-0 z-50 bg-white shadow-sm`}
    >
      <div className="max-w-7xl mx-auto px-4 lg:px-10 py-2 flex justify-between items-center font-medium">
        <Link href="/" className="shrink-0">
          <img
            src="/assets/image/logo-1.jpg"
            alt="Beershiva Senior Secondary School Ranikhet"
            width={240}
            height={60}
            className="h-11 lg:h-12 w-auto object-contain"
          />
        </Link>

        <MobileNav />

        <Nav />
      </div>
    </header>
  );
};

export default Header;
