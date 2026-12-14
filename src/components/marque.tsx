import Link from "next/link";
import React from "react";

const announcements = [
  "Online Registration Open — Apply Now",
  "CBSE Affiliated • Beersheba Senior Secondary School, Ranikhet",
  "Admissions Open for Session 2026-2027 (Play Group to Class XII)",
];

const Marque = () => {
  const items = [...announcements, ...announcements];

  return (
    <div className="bg-[#3B2565] text-white py-2 overflow-hidden text-xs md:text-sm font-medium border-t border-white/10">
      <div className="animate-marquee-smooth items-center">
        {items.map((text, idx) => (
          <Link
            key={idx}
            href="/registeration"
            className="inline-flex items-center gap-3 px-6 hover:text-[#FF7A7A] transition-colors shrink-0 whitespace-nowrap"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#FF7A7A] shrink-0" />
            <span>{text}</span>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Marque;
