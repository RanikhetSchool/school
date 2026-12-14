"use client";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";

const navItems = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Message", href: "/message" },
  { label: "Academic", href: "/academics" },
  { label: "Facility", href: "/facility" },
  { label: "Photo Gallery", href: "/image-gallery" },
  { label: "Video Gallery", href: "/video-gallery" },
  { label: "TC Verify", href: "/tc-verify" },
];

const Nav = () => {
  const path = usePathname();

  return (
    <nav className="hidden lg:flex items-center gap-2 xl:gap-3 text-sm">
      <ul className="flex items-center gap-1 xl:gap-2">
        {navItems.map((item) => {
          const isActive = path === item.href;
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                className={cn(
                  "px-3 py-1.5 rounded-md transition-colors whitespace-nowrap",
                  isActive
                    ? "bg-[#FDECEC] text-[#E85050] font-semibold"
                    : "text-[#3B2565] hover:text-[#E85050] font-medium"
                )}
              >
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>

      <Link
        href="/registeration"
        className="ml-2 bg-[#3B2565] hover:bg-[#2B1A4A] text-white text-xs font-semibold uppercase tracking-wider px-5 py-2 rounded-full transition-colors whitespace-nowrap"
      >
        Register
      </Link>
    </nav>
  );
};

export default Nav;
