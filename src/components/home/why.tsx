import React from "react";
import {
  Presentation,
  Trophy,
  ShieldCheck,
  MonitorPlay,
  BookOpenCheck,
  Medal,
} from "lucide-react";

const WHY_CARDS = [
  {
    title: "Experienced Faculty",
    description:
      "Dedicated, well-qualified teachers who mentor every student with personal attention and care.",
    Icon: Presentation,
    variant: "lavender" as const,
  },
  {
    title: "Our Achievers",
    description:
      "Students who consistently excel in CBSE board examinations, academics, and co-curricular milestones.",
    Icon: Trophy,
    variant: "white" as const,
  },
  {
    title: "Safe Campus",
    description:
      "A secure, disciplined, and supportive campus environment designed for student well-being.",
    Icon: ShieldCheck,
    variant: "lavender" as const,
  },
  {
    title: "Modern Education",
    description:
      "Interactive classrooms, well-equipped science and computer labs, and activity-based learning.",
    Icon: MonitorPlay,
    variant: "dark" as const,
  },
  {
    title: "Academic Excellence",
    description:
      "A structured CBSE curriculum that builds strong conceptual foundations and critical thinking.",
    Icon: BookOpenCheck,
    variant: "white" as const,
  },
  {
    title: "Sports & Co-Curriculars",
    description:
      "Encouraging physical fitness, teamwork, and sportsmanship through regular games and activities.",
    Icon: Medal,
    variant: "dark" as const,
  },
];

const VARIANT_STYLES = {
  lavender: {
    card: "bg-[#EBE3FA]",
    title: "text-[#2B1E54]",
    desc: "text-[#5A5570]",
    iconBox: "bg-white shadow-sm",
    icon: "text-[#2B1E54]",
  },
  white: {
    card: "bg-white border border-[#F0ECF8] shadow-[0_8px_30px_-10px_rgba(43,30,84,0.06)]",
    title: "text-[#2B1E54]",
    desc: "text-[#5A5570]",
    iconBox: "bg-[#F4F1FA]",
    icon: "text-[#2B1E54]",
  },
  dark: {
    card: "bg-[#341E63]",
    title: "text-white",
    desc: "text-white/85",
    iconBox: "bg-white/10 border border-white/10",
    icon: "text-white/90",
  },
};

const Why = () => {
  return (
    <section className="bg-white py-16 lg:py-24">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#2B1E54] tracking-tight">
            Why Beersheba School
          </h2>
          <div className="w-10 h-1 bg-[#F15A5A] rounded-full mx-auto mt-3 mb-4" />
          <p className="text-xs sm:text-sm text-[#6B6580] leading-relaxed">
            Discover what makes us the preferred choice for excellence in
            education and holistic growth.
          </p>
        </div>

        {/* 6-Card Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {WHY_CARDS.map(({ title, description, Icon, variant }) => {
            const styles = VARIANT_STYLES[variant];
            return (
              <div
                key={title}
                className={`rounded-2xl p-6 sm:p-7 flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1 ${styles.card}`}
              >
                <div className="flex items-start justify-between gap-4">
                  <h3
                    className={`text-lg sm:text-xl font-extrabold leading-snug ${styles.title}`}
                  >
                    {title}
                  </h3>
                  <div
                    className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${styles.iconBox}`}
                  >
                    <Icon className={`w-5 h-5 ${styles.icon}`} />
                  </div>
                </div>

                <p className={`text-xs sm:text-sm leading-relaxed mt-5 ${styles.desc}`}>
                  {description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Why;
