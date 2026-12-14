import React from "react";
import IconCard from "./icon-card";
import { Eye, Goal } from "lucide-react";

const SCHOOL_INFO = [
  { label: "Medium of Instruction", value: "English" },
  { label: "Board Affiliated To", value: "C.B.S.E." },
  { label: "Affiliation No.", value: "3530115" },
  { label: "Affiliation Status", value: "1 April 2022 to 31 March 2027" },
  { label: "Norms Followed for Fixing Fees", value: "As per State Government" },
];

const OurDesc = () => {
  return (
    <section className="bg-white py-16 lg:py-24">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto">
          <div className="w-10 h-1 bg-[#F15A5A] rounded-full mx-auto mb-3" />
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#2B1E54] tracking-tight">
            Milestones of Excellence
          </h2>
          <p className="text-xs sm:text-sm text-[#5A5570] mt-3 leading-relaxed">
            At Beersheba School, we take pride in our rich legacy of excellence,
            supported by a vibrant community of alumni, advanced facilities, and
            a comprehensive library.
          </p>
        </div>

        <div className="mt-10">
          <IconCard />
        </div>

        <p className="max-w-4xl mx-auto text-center text-xs sm:text-sm text-[#5A5570] leading-relaxed mt-8">
          Beersheba School, located in Ranikhet, was established in the heart of
          the city with an initial enrollment of only 60 children. This
          co-educational English Medium school was founded by the late Shri. and
          Smt. N.N.D. Bhatt, whose unwavering efforts shaped the institution&apos;s
          growth and legacy.
        </p>

        {/* School Information Table Card */}
        <div className="max-w-4xl mx-auto mt-10 bg-white rounded-2xl border border-[#F0ECF8] shadow-[0_10px_30px_-10px_rgba(43,30,84,0.06)] overflow-hidden">
          <table className="w-full text-left border-collapse">
            <tbody>
              {SCHOOL_INFO.map((row, index) => (
                <tr
                  key={row.label}
                  className={index % 2 === 0 ? "bg-[#FAF8FD]" : "bg-white"}
                >
                  <td className="py-3.5 px-5 sm:px-6 text-xs sm:text-sm font-bold text-[#2B1E54] border-b border-[#F0ECF8] w-1/2">
                    {row.label}
                  </td>
                  <td className="py-3.5 px-5 sm:px-6 text-xs sm:text-sm font-medium text-[#5A5570] border-b border-[#F0ECF8]">
                    {row.value}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mission & Vision Cards */}
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
          <div className="bg-[#EBE3FA] rounded-2xl p-7 sm:p-8">
            <div className="w-12 h-12 rounded-xl bg-white shadow-sm flex items-center justify-center mb-5">
              <Goal className="w-6 h-6 text-[#F15A5A]" />
            </div>
            <h3 className="text-xl font-extrabold text-[#2B1E54] mb-3">
              Our Mission
            </h3>
            <p className="text-xs sm:text-sm text-[#4A4363] leading-relaxed">
              At Beershiva Sr. Sec School, Ranikhet, our mission is to foster a
              nurturing and inclusive learning environment that empowers students
              to reach their full potential. We strive to instill a passion for
              learning, critical thinking skills, and values that prepare our
              students to become responsible global citizens.
            </p>
          </div>

          <div className="bg-[#341E63] text-white rounded-2xl p-7 sm:p-8">
            <div className="w-12 h-12 rounded-xl bg-white/10 border border-white/10 flex items-center justify-center mb-5">
              <Eye className="w-6 h-6 text-[#F15A5A]" />
            </div>
            <h3 className="text-xl font-extrabold text-white mb-3">
              Our Vision
            </h3>
            <p className="text-xs sm:text-sm text-white/85 leading-relaxed">
              Our vision at Beershiva Sr. Sec School, Ranikhet, is to be a
              beacon of educational excellence, recognized for our commitment to
              academic rigor, innovation, and character development. We envision
              a vibrant community where students are inspired to excel
              academically, embrace diversity, and contribute positively to
              society.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurDesc;
