import React from "react";
import { ShieldCheck, CheckCircle2, TrendingUp } from "lucide-react";

const MissionAndValues = () => {
  return (
    <section className="bg-white py-16 lg:py-24">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#2B1E54] tracking-tight">
            Vision &amp; Our Values
          </h2>
          <div className="w-10 h-1 bg-[#F15A5A] rounded-full mx-auto mt-3 mb-4" />
          <p className="text-xs sm:text-sm text-[#6B6580] leading-relaxed">
            Nurturing the leaders of tomorrow through a balanced approach to
            academic excellence and moral character.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4 sm:gap-5">
          {/* Row 1: Our Core Values */}
          <div className="lg:col-span-6 bg-[#EBE3FA] rounded-2xl p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-xl bg-white shadow-sm flex items-center justify-center mb-5">
                <ShieldCheck className="w-5 h-5 text-[#F15A5A]" />
              </div>
              <h3 className="text-xl font-extrabold text-[#2B1E54] mb-2.5">
                Our Core Values
              </h3>
              <p className="text-xs sm:text-sm text-[#4A4363] leading-relaxed mb-6">
                At Beershiva School, we are committed to fostering a nurturing
                and inclusive environment where every student can thrive.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <span className="bg-white rounded-full px-3.5 py-1.5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#2B1E54] shadow-sm">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#F15A5A]" />
                <span>Honesty &amp; Respect</span>
              </span>
              <span className="bg-white rounded-full px-3.5 py-1.5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#2B1E54] shadow-sm">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#F15A5A]" />
                <span>Excellence</span>
              </span>
            </div>
          </div>

          {/* Row 1: OUR VISION Image */}
          <div className="lg:col-span-3 relative rounded-2xl overflow-hidden min-h-[240px]">
            <img
              src="/assets/image/vision-students.jpg"
              alt="Our Vision"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
            <span className="absolute bottom-4 left-4 text-white font-extrabold text-sm tracking-wide uppercase">
              OUR VISION
            </span>
          </div>

          {/* Row 1: Vision Details */}
          <div className="lg:col-span-3 bg-white rounded-2xl p-6 sm:p-7 border border-[#F0ECF8] shadow-[0_8px_30px_-10px_rgba(43,30,84,0.06)] flex flex-col">
            <div className="w-10 h-10 rounded-xl bg-[#FEF2F2] flex items-center justify-center mb-5">
              <CheckCircle2 className="w-5 h-5 text-[#F15A5A]" />
            </div>
            <h3 className="text-base sm:text-lg font-extrabold text-[#2B1E54] mb-2">
              Vision Details
            </h3>
            <p className="text-xs text-[#6B6580] leading-relaxed">
              At Beershiva School, we are committed to fostering a nurturing
              environment.
            </p>
          </div>

          {/* Row 2: OUR MISSION Image */}
          <div className="lg:col-span-5 relative rounded-2xl overflow-hidden min-h-[220px]">
            <img
              src="/assets/image/mission-lab.jpg"
              alt="Our Mission"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
            <span className="absolute bottom-4 left-4 text-white font-extrabold text-sm tracking-wide uppercase">
              OUR MISSION
            </span>
          </div>

          {/* Row 2: Our Mission Dark Card */}
          <div className="lg:col-span-7 bg-[#3B236E] rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center gap-5 sm:gap-6 text-white">
            <div className="w-12 h-12 rounded-xl bg-white/10 border border-white/10 flex items-center justify-center shrink-0">
              <TrendingUp className="w-6 h-6 text-[#D6C9EF]" />
            </div>
            <div>
              <p className="text-xs sm:text-sm text-white/90 leading-relaxed mb-4">
                Our mission is to provide a comprehensive education that
                nurtures academic excellence, personal growth, and social
                responsibility.
              </p>
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="px-3.5 py-1 rounded-full bg-white/10 border border-white/15 text-[10px] font-bold tracking-wider uppercase text-white/90">
                  HOLISTIC GROWTH
                </span>
                <span className="px-3.5 py-1 rounded-full bg-white/10 border border-white/15 text-[10px] font-bold tracking-wider uppercase text-white/90">
                  INNOVATION
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MissionAndValues;
