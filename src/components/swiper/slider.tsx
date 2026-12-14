"use client";

import React, { useState } from "react";
import Pagination from "./pagination";
import { poppins } from "@/utils/font";
import Link from "next/link";
import { ArrowRight, GraduationCap } from "lucide-react";

const slides = [
  {
    tagline:
      "Empowering students with knowledge, values, and skills for a brighter future.",
  },
  {
    tagline:
      "Cultivating adaptability and resilience to thrive in a changing world.",
  },
  {
    tagline:
      "Fostering holistic growth and building a foundation for lifelong success.",
  },
];

const Slider = ({
  source,
}: {
  source: {
    homeVideoBanner: {
      url: string;
    }[];
  };
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  return (
    <div className="relative w-full mx-auto overflow-hidden">
      <div
        className="flex transition-transform duration-500 ease-out"
        style={{ transform: `translateX(-${currentIndex * 100}%)` }}
      >
        {slides.map((slide, idx) => (
          <div
            key={idx}
            className="relative min-w-full h-[400px] md:h-[480px] lg:h-[540px]"
          >
            <video
              src={source?.homeVideoBanner?.[idx]?.url}
              autoPlay
              muted
              loop
              playsInline
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-[#2B1A4A]/65 px-4 py-8 text-white flex flex-col justify-center items-center gap-3 md:gap-4 text-center">
              <div className="inline-flex items-center gap-2 bg-[#3B2565]/80 border border-white/20 backdrop-blur-sm rounded-full px-4 py-1 text-[11px] font-medium tracking-widest uppercase text-white/90">
                <GraduationCap className="w-3.5 h-3.5 text-[#FF7A7A]" />
                <span>CBSE Affiliated • Ranikhet</span>
              </div>

              <p
                className={`${poppins.className} text-xs md:text-sm font-medium tracking-[0.25em] uppercase text-white/90 mt-1`}
              >
                Welcome To
              </p>

              <h1
                className={`${poppins.className} text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-tight max-w-4xl`}
              >
                Beersheba Senior Secondary School
              </h1>

              <p
                className={`${poppins.className} text-sm md:text-base font-semibold tracking-[0.3em] uppercase text-[#FF7A7A]`}
              >
                Ranikhet
              </p>

              <p className="text-white/90 text-sm md:text-base max-w-2xl">
                {slide.tagline}
              </p>

              <div className="flex flex-wrap justify-center items-center gap-4 mt-2 z-20">
                <Link
                  href="/registeration"
                  className="inline-flex items-center gap-2 bg-[#E85050] hover:bg-[#d63e3e] text-white text-sm font-semibold px-6 py-2.5 rounded-full shadow-lg transition-colors"
                >
                  <span>Join Our School</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/about"
                  className="inline-flex items-center justify-center bg-white/15 hover:bg-white/25 border border-white/30 backdrop-blur-sm text-white text-sm font-semibold px-6 py-2.5 rounded-full transition-colors"
                >
                  Learn About Us
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>

      <Pagination currentIndex={currentIndex} goToSlide={goToSlide} />
    </div>
  );
};

export default Slider;
