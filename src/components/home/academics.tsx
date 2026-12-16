"use client";

import React, { useState } from "react";

const ACADEMIC_TABS = [
  {
    id: "early-years",
    label: "EARLY YEARS",
    badge: "NURSERY & KINDERGARTEN",
    title: "Early Years",
    image: "/assets/image/early-years.jpg",
    description:
      "In our Early Years program, we focus on providing a nurturing and stimulating environment for young learners. Through play-based learning and structured activities, we lay the foundation for cognitive, social, and emotional development.",
  },
  {
    id: "elementary",
    label: "ELEMENTARY",
    badge: "CLASSES I – V",
    title: "Elementary School",
    image: "/assets/image/elementary-school.jpg",
    description:
      "At Beershiva School's Elementary School, we strive to ignite curiosity and passion for knowledge. Our curriculum blends academic rigor with creative exploration, encouraging students to discover their interests and develop essential skills.",
  },
  {
    id: "middle-school",
    label: "MIDDLE SCHOOL",
    badge: "CLASSES VI – VIII",
    title: "Middle School",
    image: "/assets/image/middle-school.jpg",
    description:
      "In Middle School, we empower students to explore and excel academically while nurturing their personal growth. Our curriculum is designed to deepen their understanding of various subjects and develop critical thinking skills.",
  },
  {
    id: "high-school",
    label: "HIGH SCHOOL",
    badge: "CLASSES IX – XII",
    title: "High School",
    image: "/assets/image/high-school.jpg",
    description:
      "At Beershiva School's High School, we focus on academic excellence and preparing students for future success. We challenge students to reach their full potential through a rigorous curriculum and personalized guidance.",
  },
  {
    id: "examination",
    label: "EXAMINATION",
    badge: "ASSESSMENT & EVALUATION",
    title: "Examination",
    image: "/assets/image/examination-study.jpg",
    description:
      "Examinations at Beershiva School are conducted with a commitment to fairness, transparency, and academic integrity. We assess student progress and achievement through regular assessments, standardized tests, and project-based evaluations.",
  },
];

const Academics = () => {
  const [activeTab, setActiveTab] = useState(ACADEMIC_TABS[0].id);
  const current =
    ACADEMIC_TABS.find((tab) => tab.id === activeTab) || ACADEMIC_TABS[0];

  return (
    <section className="bg-white py-16 lg:py-24">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#2B1E54] tracking-tight">
            Academics
          </h2>
          <div className="w-10 h-1 bg-[#F15A5A] rounded-full mx-auto mt-3 mb-4" />
          <p className="text-xs sm:text-sm text-[#6B6580] leading-relaxed">
            A legacy of excellence in education, nurturing students from their
            early years through high school graduation.
          </p>
        </div>

        {/* Pill Tab Bar */}
        <div className="mt-10 mb-10 flex justify-center">
          <div
            role="tablist"
            aria-label="Academic programs"
            className="bg-[#F4F1FA] p-1.5 rounded-full inline-flex flex-wrap justify-center gap-1 sm:gap-2"
          >
            {ACADEMIC_TABS.map((tab) => {
              const isActive = tab.id === activeTab;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab.id)}
                  className={`rounded-full px-5 sm:px-7 py-2.5 text-[11px] font-bold tracking-wider uppercase transition-all ${
                    isActive
                      ? "bg-[#3B236E] text-white shadow-sm"
                      : "text-[#2B1E54] hover:text-[#3B236E]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Content Card */}
        <div className="w-full mx-auto bg-white rounded-3xl p-6 sm:p-10 shadow-[0_20px_50px_-15px_rgba(43,30,84,0.08)] border border-[#F2EFF8]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Image */}
            <div className="lg:col-span-6">
              <div className="rounded-2xl overflow-hidden aspect-[4/3] w-full shadow-md bg-gray-100">
                <img
                  src={current.image}
                  alt={current.title}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Right Content */}
            <div className="lg:col-span-6">
              <span className="inline-block px-3.5 py-1 rounded-full bg-[#FDECEC] text-[#E04F5F] text-[10px] font-bold tracking-wider uppercase mb-3">
                {current.badge}
              </span>

              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#2B1E54] tracking-tight mb-4">
                {current.title}
              </h3>

              <p className="text-xs sm:text-sm text-[#5A5570] leading-relaxed mb-6">
                {current.description}
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <span className="bg-[#FAF8FD] border border-[#F0ECF8] rounded-full px-3.5 py-1.5 inline-flex items-center gap-2 text-[11px] font-bold tracking-wider uppercase text-[#2B1E54]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#F15A5A]" />
                  <span>HOLISTIC GROWTH</span>
                </span>
                <span className="bg-[#FAF8FD] border border-[#F0ECF8] rounded-full px-3.5 py-1.5 inline-flex items-center gap-2 text-[11px] font-bold tracking-wider uppercase text-[#2B1E54]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#60A5FA]" />
                  <span>EXPERT FACULTY</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Academics;
