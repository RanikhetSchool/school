import React from "react";
import { Award } from "lucide-react";

interface TopperProps {
  class10Toppers: TopperDetailsType[];
  class12Toppers: TopperDetailsType[];
  class10Heading?: string;
  class10Desc?: string;
  class12Heading?: string;
  class12Desc?: string;
}

interface TopperSectionProps {
  badge: string;
  title: string;
  subtitle?: string;
  classLabel: string;
  accentColor: string;
  showSubject?: boolean;
  toppers: TopperDetailsType[];
}

const TopperSection = ({
  badge,
  title,
  subtitle,
  classLabel,
  accentColor,
  showSubject = false,
  toppers,
}: TopperSectionProps) => {
  return (
    <div>
      <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="inline-block px-3.5 py-1 rounded-full bg-[#FDECEC] text-[#E04F5F] text-[10px] font-bold tracking-wider uppercase mb-3">
            {badge}
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#2B1E54] tracking-tight">
            {title}
          </h2>
          {subtitle && (
            <p className="text-xs sm:text-sm text-[#5A5570] leading-relaxed mt-2 max-w-3xl">
              {subtitle}
            </p>
          )}
        </div>
      </div>

      {toppers.length === 0 ? (
        <div className="bg-white rounded-2xl border border-[#F0ECF8] p-8 text-center text-sm text-[#5A5570]">
          Topper records will be updated shortly.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {toppers.map((t) => (
            <article
              key={t.id}
              className="rounded-2xl overflow-hidden shadow-[0_12px_30px_-10px_rgba(43,30,84,0.18)] bg-white border border-[#F0ECF8] hover:-translate-y-1 transition-transform duration-300"
            >
              <div
                className="px-4 py-2.5 flex items-center justify-between text-white"
                style={{ backgroundColor: accentColor }}
              >
                <span className="text-[10px] font-bold tracking-wider uppercase text-white/95 truncate pr-2">
                  {showSubject ? t.subject || "OVERALL" : classLabel}
                </span>
                <span className="text-sm font-extrabold shrink-0">
                  {t.percentage}%
                </span>
              </div>

              <div className="relative aspect-[4/4.4] w-full bg-[#7EC8E3]">
                {t.topperImage?.url ? (
                  <img
                    src={t.topperImage.url}
                    alt={`${t.name} - ${classLabel} Topper`}
                    className="block w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-[#EBE3FA] text-[#2B1E54]">
                    <Award className="w-12 h-12 opacity-40" />
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[#2B1E54] via-[#2B1E54]/30 to-transparent" />
                <div className="absolute bottom-3.5 left-4 right-4">
                  <h3 className="text-white font-extrabold text-sm sm:text-base uppercase leading-tight truncate">
                    {t.name}
                  </h3>
                  <p className="text-white/80 text-[10px] font-semibold tracking-wider uppercase mt-0.5">
                    {classLabel}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
};

const Topper = ({
  class10Toppers,
  class12Toppers,
  class10Heading,
  class10Desc,
  class12Heading,
  class12Desc,
}: TopperProps) => {
  return (
    <section className="bg-[#FAF8FD] py-14 sm:py-16 lg:py-20">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 space-y-16">
        {/* Page Header */}
        <header className="text-center max-w-2xl mx-auto">
          <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#2B1E54] tracking-tight">
            Our Board Toppers
          </h1>
          <div className="w-14 h-[3px] bg-[#E83A3A] rounded-full mx-auto mt-3.5 mb-4" />
          <p className="text-sm sm:text-base text-[#5A5570] leading-relaxed">
            Celebrating the outstanding academic achievements of our Class 10th
            and Class 12th students.
          </p>
        </header>

        {/* Class 10th Toppers First */}
        <TopperSection
          badge="CLASS X ACHIEVEMENTS"
          title={class10Heading || "Class 10th Toppers"}
          subtitle={class10Desc}
          classLabel="CLASS X"
          accentColor="#3B236E"
          toppers={class10Toppers}
        />

        {/* Class 12th Toppers Second */}
        <TopperSection
          badge="CLASS XII ACHIEVEMENTS"
          title={class12Heading || "Class 12th Toppers"}
          subtitle={class12Desc}
          classLabel="CLASS XII"
          accentColor="#F15A5A"
          showSubject
          toppers={class12Toppers}
        />
      </div>
    </section>
  );
};

export default Topper;
