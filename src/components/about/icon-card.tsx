import { Award, BookMarked, Monitor, Users } from "lucide-react";
import React from "react";

const MILESTONES = [
  {
    value: "5,000+",
    label: "Alumni",
    Icon: Users,
    featured: false,
  },
  {
    value: "32+",
    label: "Years of Excellence (Est. 1994)",
    Icon: Award,
    featured: true,
  },
  {
    value: "3,000+",
    label: "Library Books",
    Icon: BookMarked,
    featured: false,
  },
  {
    value: "25+",
    label: "Computer Systems",
    Icon: Monitor,
    featured: false,
  },
];

const IconCard = () => {
  return (
    <div className="grid grid-cols-1 py-10 px-5 md:px-10 md:grid-cols-2 lg:grid-cols-4 gap-5 mt-5">
      {MILESTONES.map(({ value, label, Icon, featured }) => (
        <div
          key={label}
          className={`shadow-lg flex-col p-6 rounded-xl flex justify-center items-center text-center ${
            featured ? "bg-[#3B2565] text-white" : "bg-white text-[#2B1E54]"
          }`}
        >
          <Icon
            size={48}
            className={featured ? "text-white" : "text-[#3B2565]"}
            aria-hidden="true"
          />
          <p className="text-lg font-bold mt-3 md:mt-4">{value}</p>
          <p
            className={`text-xs sm:text-sm mt-0.5 ${
              featured ? "text-white/90" : "text-[#5A5570]"
            }`}
          >
            {label}
          </p>
        </div>
      ))}
    </div>
  );
};

export default IconCard;
