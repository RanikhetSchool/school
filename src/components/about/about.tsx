import React from "react";
import { Sparkles, BookOpen, Monitor, Users } from "lucide-react";

const About = () => {
  return (
    <section className="bg-gradient-to-br from-[#F7F4FC] via-[#FAF7FD] to-white py-16 lg:py-24">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Left Column */}
        <div className="lg:col-span-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EFE9F9] text-[#4C3D75] text-[11px] font-bold tracking-wider uppercase mb-5">
            <Sparkles className="w-3.5 h-3.5 text-[#F15A5A]" />
            <span>ABOUT US • EST. 1994</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#2B1E54] tracking-tight">
            Beersheba School
          </h2>
          <div className="w-12 h-1 bg-[#F15A5A] rounded-full mt-3 mb-6" />

          <p className="text-[#5A5570] text-sm sm:text-[15px] leading-relaxed mb-4">
            Established in the heart of Ranikhet, Beersheba Sr. Sec. School
            began its journey in 1994 under the visionary leadership of the late
            Shri. and Smt. N.N.D. Bhatt. Starting with just 60 students, their
            dedication and inspiration have been pivotal in shaping the
            school&apos;s growth and commitment to educational excellence.
          </p>

          <p className="text-[#5A5570] text-sm sm:text-[15px] leading-relaxed mb-8">
            Over the decades, Beershiva Sr. Sec. School has expanded to
            accommodate a diverse student body and a dedicated faculty committed
            to holistic development. Affiliated with CBSE and adhering to state
            government norms, we uphold rigorous standards in education to
            prepare students for a successful future.
          </p>

          {/* Quick Stats */}
          <div className="grid grid-cols-3 gap-3 sm:gap-4">
            <div className="bg-white rounded-xl p-4 shadow-[0_6px_24px_-6px_rgba(43,30,84,0.08)] border border-[#F2EFF8]">
              <div className="flex items-center gap-1.5 text-[#2B1E54] font-extrabold text-lg sm:text-xl">
                <Users className="w-4 h-4 text-[#F15A5A]" />
                <span>60+</span>
              </div>
              <p className="text-[11px] sm:text-xs text-[#7A748E] font-medium mt-0.5">
                Initial Batch
              </p>
            </div>
            <div className="bg-white rounded-xl p-4 shadow-[0_6px_24px_-6px_rgba(43,30,84,0.08)] border border-[#F2EFF8]">
              <div className="flex items-center gap-1.5 text-[#2B1E54] font-extrabold text-lg sm:text-xl">
                <BookOpen className="w-4 h-4 text-[#F15A5A]" />
                <span>3,000+</span>
              </div>
              <p className="text-[11px] sm:text-xs text-[#7A748E] font-medium mt-0.5">
                Library Books
              </p>
            </div>
            <div className="bg-white rounded-xl p-4 shadow-[0_6px_24px_-6px_rgba(43,30,84,0.08)] border border-[#F2EFF8]">
              <div className="flex items-center gap-1.5 text-[#2B1E54] font-extrabold text-lg sm:text-xl">
                <Monitor className="w-4 h-4 text-[#F15A5A]" />
                <span>25+</span>
              </div>
              <p className="text-[11px] sm:text-xs text-[#7A748E] font-medium mt-0.5">
                Computer Systems
              </p>
            </div>
          </div>
        </div>

        {/* Right Column - Overlapping Photo Collage */}
        <div className="lg:col-span-6">
          <div className="grid grid-cols-2 gap-4 sm:gap-6 items-center">
            <div className="rounded-2xl overflow-hidden shadow-[0_20px_50px_-15px_rgba(43,30,84,0.2)] border-4 border-white aspect-[3/4]">
              <img
                src="/assets/image/about-us-campus.jpg"
                alt="Beersheba School Campus"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="rounded-2xl overflow-hidden shadow-[0_20px_50px_-15px_rgba(43,30,84,0.2)] border-4 border-white aspect-[3/4] mt-8 sm:mt-12">
              <img
                src="/assets/image/about-us-students.jpg"
                alt="Beersheba School Students"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
