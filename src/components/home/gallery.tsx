import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const dynamic = "force-dynamic";

const Gallery = ({
  image,
}: {
  image: {
    url: string;
  }[];
}) => {
  return (
    <section className="bg-white py-16 lg:py-24">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto">
          <div className="w-10 h-1 bg-[#F15A5A] rounded-full mx-auto mb-3" />
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1A1423] tracking-tight">
            Gallery
          </h2>
          <p className="text-xs sm:text-sm text-[#5A5570] mt-2.5">
            Glimpses of campus life, events, and student celebrations at
            Beersheba Ranikhet.
          </p>
        </div>

        {/* 3-Column Image Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {image?.slice(0, 6).map((uri, index) => (
            <div
              key={index}
              className="rounded-2xl overflow-hidden aspect-[4/3] bg-gray-100 shadow-[0_8px_24px_-8px_rgba(43,30,84,0.08)] group"
            >
              <img
                src={uri.url}
                alt={`Gallery image ${index + 1}`}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-10 flex justify-center">
          <Link
            href="/image-gallery"
            className="inline-flex items-center gap-2 bg-[#3B236E] hover:bg-[#2B1E54] text-white text-xs sm:text-sm font-semibold px-7 py-3.5 rounded-full shadow-[0_10px_24px_-6px_rgba(59,38,103,0.4)] transition-colors"
          >
            <span>View Full Gallery</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Gallery;
