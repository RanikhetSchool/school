"use client";
import { cn } from "@/lib/utils";
import { poppins } from "@/utils/font";
import React from "react";

const tabs = [
  "You Learn | We Educate",
  "You Evolve | We Adapt",
  "You Grow | We Build",
];

const Pagination = ({
  currentIndex,
  goToSlide,
}: {
  currentIndex: number;
  goToSlide: (index: number) => void;
}) => {
  return (
    <div className={`${poppins.className} w-full mt-2`}>
      <div className="w-full relative grid grid-cols-3 gap-1.5 md:gap-2.5">
        {tabs.map((label, idx) => {
          const isActive = idx === currentIndex;
          return (
            <button
              key={label}
              type="button"
              onClick={() => goToSlide(idx)}
              className={cn(
                "relative h-12 md:h-14 w-full flex justify-center items-center px-2 cursor-pointer transition-colors duration-200 text-white font-semibold text-xs sm:text-sm md:text-base",
                isActive
                  ? "bg-[#3B2565]"
                  : "bg-[#E85050] hover:bg-[#d63e3e]"
              )}
            >
              {isActive && (
                <span
                  aria-hidden="true"
                  className="absolute -top-3 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[10px] border-l-transparent border-r-[10px] border-r-transparent border-b-[12px] border-b-white z-30"
                />
              )}
              <span className="text-center leading-tight">{label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default Pagination;
