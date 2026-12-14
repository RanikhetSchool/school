"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Sparkles,
  BookOpen,
  Award,
  ArrowRight,
  ArrowLeft,
  Building2,
  Lightbulb,
  BookMarked,
  Presentation,
} from "lucide-react";

type FeaturedItem = {
  id: string;
  newsHeading: string;
  newsImage: { url: string };
};

const HIGHLIGHTS_CARDS = [
  {
    title: "Modern Campus",
    desc: "Innovative learning spaces designed for academic growth.",
    link: "/image-gallery/cm5mnfbsx02mx07o1cneh7g2p",
    Icon: Building2,
    iconColor: "text-[#8B5CF6]",
    iconBg: "bg-[#F4F0FD]",
  },
  {
    title: "Expert Faculty",
    desc: "Passionate educators committed to student success.",
    link: "/image-gallery/cm5mnegp902d807o727z5rmcy",
    Icon: Lightbulb,
    iconColor: "text-[#22C55E]",
    iconBg: "bg-[#EEFBF3]",
  },
  {
    title: "Rich Library",
    desc: "Extensive resources and digital learning tools.",
    link: "/image-gallery/cm5moi6bh037107o75b1f654h",
    Icon: BookMarked,
    iconColor: "text-[#3B2667]",
    iconBg: "bg-[#F2EFF9]",
  },
  {
    title: "Smart Learning",
    desc: "Next-gen technology integrated into every classroom.",
    link: "/image-gallery/cm5moitf803ei07o1bwivnwd7",
    Icon: Presentation,
    iconColor: "text-[#F15A5A]",
    iconBg: "bg-[#FEF1F1]",
  },
];

const Video = ({ featured }: { featured: FeaturedItem[] }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const items = featured?.length ? featured : [];
  const currentItem = items[activeIndex];

  const handlePrev = () => {
    if (!items.length) return;
    setActiveIndex((prev) => (prev === 0 ? items.length - 1 : prev - 1));
  };

  const handleNext = () => {
    if (!items.length) return;
    setActiveIndex((prev) => (prev === items.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#F7F4FC] via-[#FAF7FD] to-[#FDF5F7] py-16 lg:py-24">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
        {/* Top Two-Column Hero Area */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column */}
          <div className="lg:col-span-7">
            {/* Pill Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EFE9F9] text-[#4C3D75] text-[11px] font-bold tracking-wider uppercase mb-6">
              <Sparkles className="w-3.5 h-3.5 text-[#F15A5A]" />
              <span>EST. 1994 • RANIKHET, UTTARAKHAND</span>
            </div>

            {/* Heading */}
            <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight leading-[1.12] text-[#2B1E54]">
              Leading School
              <span className="block mt-1">
                <span className="text-[#F15A5A]">in City</span> Since 1994
              </span>
            </h2>

            {/* Accent Bar */}
            <div className="w-12 h-1 bg-[#F15A5A] rounded-full mt-4 mb-6" />

            {/* Description */}
            <p className="text-[#5A5570] text-sm sm:text-[15px] leading-relaxed max-w-xl mb-8">
              Empowering minds and inspiring futures for over three decades,
              Beersheba Senior Secondary School in Ranikhet stands as a beacon
              of educational excellence—nurturing confident, compassionate, and
              capable learners through academic rigor and holistic development.
            </p>

            {/* 3 Stat Cards */}
            <div className="grid grid-cols-3 gap-3 sm:gap-4 max-w-lg mb-8">
              <div className="bg-white/95 rounded-xl p-3.5 sm:p-4 shadow-[0_6px_24px_-6px_rgba(43,30,84,0.08)] border border-white">
                <div className="text-lg sm:text-xl font-extrabold text-[#2B1E54]">
                  32+
                </div>
                <div className="text-[11px] sm:text-xs text-[#7A748E] font-medium mt-0.5">
                  Years of Legacy
                </div>
              </div>

              <div className="bg-white/95 rounded-xl p-3.5 sm:p-4 shadow-[0_6px_24px_-6px_rgba(43,30,84,0.08)] border border-white">
                <div className="flex items-center gap-1.5">
                  <BookOpen className="w-4 h-4 text-[#F15A5A] shrink-0" />
                  <span className="text-base sm:text-lg font-extrabold text-[#2B1E54]">
                    CBSE
                  </span>
                </div>
                <div className="text-[11px] sm:text-xs text-[#7A748E] font-medium mt-0.5">
                  Affiliated Curriculum
                </div>
              </div>

              <div className="bg-white/95 rounded-xl p-3.5 sm:p-4 shadow-[0_6px_24px_-6px_rgba(43,30,84,0.08)] border border-white">
                <div className="flex items-center gap-1.5">
                  <Award className="w-4 h-4 text-[#F15A5A] shrink-0" />
                  <span className="text-base sm:text-lg font-extrabold text-[#2B1E54]">
                    100%
                  </span>
                </div>
                <div className="text-[11px] sm:text-xs text-[#7A748E] font-medium mt-0.5">
                  Holistic Focus
                </div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-6">
              <Link
                href="/news-event"
                className="bg-[#3B2667] hover:bg-[#2B1E54] text-white text-xs sm:text-sm font-semibold px-6 py-3.5 rounded-full shadow-[0_10px_24px_-6px_rgba(59,38,103,0.45)] inline-flex items-center gap-2 transition-colors"
              >
                <span>Explore Highlights</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                href="/about"
                className="text-[#2B1E54] hover:text-[#F15A5A] text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 transition-colors"
              >
                <span>Discover Our Story</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Right Column - Campus Highlights Card */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="w-full max-w-sm bg-white/75 backdrop-blur-md rounded-3xl p-4 sm:p-5 shadow-[0_20px_50px_-12px_rgba(43,30,84,0.12)] border border-white/90">
              {currentItem ? (
                <div className="bg-white rounded-2xl p-3 sm:p-3.5 shadow-sm border border-[#F2EFF8]">
                  <div className="relative w-full aspect-square rounded-xl overflow-hidden bg-gray-100">
                    <img
                      src={currentItem.newsImage?.url}
                      alt={currentItem.newsHeading || "Campus highlight"}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="px-2 pt-4 pb-1 text-center">
                    <Link href={`/news-event/${currentItem.id}`}>
                      <h3 className="text-sm sm:text-[15px] font-bold text-[#2B1E54] leading-snug line-clamp-2 hover:text-[#F15A5A] transition-colors">
                        {currentItem.newsHeading}
                      </h3>
                    </Link>
                    <Link
                      href={`/news-event/${currentItem.id}`}
                      className="mt-2.5 inline-flex items-center justify-center gap-1 text-[11px] font-bold tracking-wider uppercase text-[#F15A5A] hover:text-[#d94343] transition-colors"
                    >
                      <span>MORE DETAILS</span>
                      <ArrowRight className="w-3 h-3" />
                    </Link>
                  </div>
                </div>
              ) : (
                <div className="bg-white rounded-2xl p-8 text-center text-sm text-[#7A748E]">
                  No highlights available
                </div>
              )}

              {/* Bottom Controls */}
              <div className="flex items-center justify-between pt-4 px-1">
                <span className="text-[10px] sm:text-[11px] font-bold tracking-widest uppercase text-[#8A849E]">
                  CAMPUS HIGHLIGHTS
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous highlight"
                    className="w-8 h-8 rounded-full bg-white shadow-sm border border-[#EDE9F5] flex items-center justify-center text-[#2B1E54] hover:bg-[#F8F5FD] transition-colors"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next highlight"
                    className="w-8 h-8 rounded-full bg-white shadow-sm border border-[#EDE9F5] flex items-center justify-center text-[#2B1E54] hover:bg-[#F8F5FD] transition-colors"
                  >
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom 4 Feature Cards */}
        <div className="mt-14 lg:mt-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {HIGHLIGHTS_CARDS.map(({ title, desc, link, Icon, iconColor, iconBg }) => (
            <Link
              key={title}
              href={link}
              className="bg-white rounded-2xl p-6 sm:p-7 text-center shadow-[0_10px_30px_-10px_rgba(43,30,84,0.07)] border border-[#F5F2FA] hover:-translate-y-1 transition-transform duration-300 flex flex-col items-center"
            >
              <div
                className={`w-12 h-12 rounded-xl ${iconBg} flex items-center justify-center mb-4`}
              >
                <Icon className={`w-6 h-6 ${iconColor}`} />
              </div>
              <h3 className="text-[15px] font-bold text-[#2B1E54] mb-2">
                {title}
              </h3>
              <p className="text-xs text-[#7A748E] leading-relaxed">{desc}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Video;
