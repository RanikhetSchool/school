import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const About = () => {
  return (
    <section className="bg-white py-16 lg:py-24">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Left Column - Image with dashed offset border */}
        <div className="lg:col-span-6 flex justify-center">
          <div className="relative w-full max-w-[440px] aspect-square">
            <div className="absolute -top-4 -left-4 w-full h-full rounded-2xl border border-dashed border-[#F3C6C6] pointer-events-none" />
            <img
              src="/assets/image/about-campus.jpg"
              alt="Beersheba School Campus"
              className="relative z-10 w-full h-full object-cover rounded-2xl shadow-[0_24px_60px_-15px_rgba(43,30,84,0.18)]"
            />
          </div>
        </div>

        {/* Right Column - Content */}
        <div className="lg:col-span-6">
          <span className="inline-block px-3.5 py-1 rounded-full bg-[#FDECEC] text-[#E04F5F] text-[11px] font-bold tracking-wider uppercase mb-4">
            FOUNDED IN 1994
          </span>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#2B1E54] tracking-tight mb-5">
            Beersheba School
          </h2>

          <p className="text-[#5A5570] text-sm sm:text-[15px] leading-relaxed mb-8">
            Founded in 1994, in Ranikhet by the late Shri and Smt. N. N. D.
            Bhatt, Beersheba School has evolved from 60 students to a leading
            educational institution. Our co-educational, English-medium school
            offers diverse courses including Humanities, Commerce, AI, Coding,
            Yoga, and Science. We boast modern facilities like state-of-the-art
            labs, a comprehensive library, and advanced computer labs. We are
            dedicated to holistic development, integrating sports, arts, and
            extracurricular activities to prepare students for future
            challenges.
          </p>

          <Link
            href="/about"
            className="inline-flex items-center gap-2.5 bg-[#3B2667] hover:bg-[#2B1E54] text-white text-xs sm:text-sm font-semibold px-6 py-3.5 rounded-xl shadow-[0_10px_24px_-6px_rgba(59,38,103,0.4)] transition-colors"
          >
            <span>Read More</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default About;
