"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Trophy, Medal, Award } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { client_query_function } from "@/lib/graphql";

const ToppersResult = () => {
  const [topper, setTopper] = useState<TopperType>();
  const [otherTopper, setOtherTopper] = useState<TopperType>();
  const [classXTopperHeading, setClassXTopperHeading] = useState<string>("");
  const [classXTopperDesc, setClassXTopperDesc] = useState<string>("");
  const [classXiiTopperHeading, setClassXiiTopperHeading] =
    useState<string>("");
  const [classXiiTopperDesc, setClassXiiTopperDesc] = useState<string>("");

  useEffect(() => {
    toppers();
  }, []);

  const query = `
  query MyQuery {
    homes {
      toppers {
        class
        id
        topperDetails {
          id
          name
          percentage
          subject
          topperImage {
            url
          }
        }
      }
      classXTopperHeading
      classXTopperDesc
      classXiiTopperHeading
      classXiiTopperDesc
    }
  }
  `;

  async function toppers() {
    const response = await client_query_function(query);
    //@ts-expect-error
    setTopper(response.homes[0].toppers[0]);
    //@ts-expect-error
    setOtherTopper(response.homes[0].toppers[1]);
    //@ts-expect-error
    setClassXTopperHeading(response.homes[0].classXTopperHeading);
    //@ts-expect-error
    setClassXTopperDesc(response.homes[0].classXTopperDesc);
    //@ts-expect-error
    setClassXiiTopperHeading(response.homes[0].classXiiTopperHeading);
    //@ts-expect-error
    setClassXiiTopperDesc(response.homes[0].classXiiTopperDesc);
  }

  return (
    <section className="bg-white py-16 lg:py-24">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#2B1E54] tracking-tight">
            Our Outstanding Results
          </h2>
          <div className="w-10 h-1 bg-[#F15A5A] rounded-full mx-auto mt-3 mb-4" />
          <p className="italic text-xs sm:text-sm text-[#6B6580]">
            &ldquo;Excellence is not a destination, it&apos;s a continuous
            journey.&rdquo;
          </p>
        </div>

        {/* Row 1: Class X Achievements */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6 px-6 sm:px-8">
            <Carousel opts={{ align: "start" }} className="w-full">
              <CarouselContent className="-ml-4">
                {topper?.topperDetails?.map((t) => (
                  <CarouselItem key={t?.id} className="pl-4 basis-1/2">
                    <div className="rounded-2xl overflow-hidden shadow-[0_12px_30px_-10px_rgba(43,30,84,0.18)] bg-[#3B236E]">
                      <div className="bg-[#3B236E] px-3.5 py-2.5 flex items-center justify-between text-white">
                        <span className="text-[10px] font-bold tracking-wider uppercase text-white/85">
                          CLASS X
                        </span>
                        <span className="text-sm font-extrabold">
                          {t?.percentage}%
                        </span>
                      </div>
                      <div className="relative aspect-[4/4.4] w-full bg-[#7EC8E3]">
                        <img
                          src={t?.topperImage?.url}
                          alt={t?.name || "Class X Topper"}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#2B1E54] via-[#2B1E54]/30 to-transparent" />
                        <div className="absolute bottom-3 left-3.5 right-3.5">
                          <p className="text-white font-extrabold text-sm sm:text-base uppercase leading-tight truncate">
                            {t?.name}
                          </p>
                          <p className="text-white/80 text-[10px] font-semibold tracking-wider uppercase mt-0.5">
                            CLASS X
                          </p>
                        </div>
                      </div>
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious className="-left-5 bg-white border-[#EDE9F5] text-[#2B1E54] shadow-md hover:bg-[#F8F5FD]" />
              <CarouselNext className="-right-5 bg-white border-[#EDE9F5] text-[#2B1E54] shadow-md hover:bg-[#F8F5FD]" />
            </Carousel>
          </div>

          <div className="lg:col-span-6">
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#FDECEC] text-[#E04F5F] text-[10px] font-bold tracking-wider uppercase mb-3">
              CLASS X ACHIEVEMENTS
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-[#2B1E54] tracking-tight mb-4">
              {classXTopperHeading || "Performance in grade X."}
            </h3>
            <p className="text-xs sm:text-sm text-[#5A5570] leading-relaxed">
              {classXTopperDesc}
            </p>
          </div>
        </div>

        {/* Row 2: Class XII Achievements */}
        <div className="mt-16 lg:mt-24 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6 order-2 lg:order-1">
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#FDECEC] text-[#E04F5F] text-[10px] font-bold tracking-wider uppercase mb-3">
              CLASS XII ACHIEVEMENTS
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-[#2B1E54] tracking-tight mb-4">
              {classXiiTopperHeading || "Performance in grade XII."}
            </h3>
            <p className="text-xs sm:text-sm text-[#5A5570] leading-relaxed">
              {classXiiTopperDesc}
            </p>
          </div>

          <div className="lg:col-span-6 order-1 lg:order-2 px-6 sm:px-8">
            <Carousel opts={{ align: "start" }} className="w-full">
              <CarouselContent className="-ml-4">
                {otherTopper?.topperDetails?.map((t) => (
                  <CarouselItem key={t?.id} className="pl-4 basis-1/2">
                    <div className="rounded-2xl overflow-hidden shadow-[0_12px_30px_-10px_rgba(43,30,84,0.18)] bg-[#F15A5A]">
                      <div className="bg-[#F15A5A] px-3.5 py-2.5 flex items-center justify-between text-white">
                        <span className="text-[10px] font-bold tracking-wider uppercase text-white/95 truncate pr-2">
                          {t?.subject || "SCIENCE"}
                        </span>
                        <span className="text-sm font-extrabold shrink-0">
                          {t?.percentage}%
                        </span>
                      </div>
                      <div className="relative aspect-[4/4.4] w-full bg-[#7EC8E3]">
                        <img
                          src={t?.topperImage?.url}
                          alt={t?.name || "Class XII Topper"}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#2B1E54] via-[#2B1E54]/30 to-transparent" />
                        <div className="absolute bottom-3 left-3.5 right-3.5">
                          <p className="text-white font-extrabold text-sm sm:text-base leading-tight truncate">
                            {t?.name}
                          </p>
                          <p className="text-white/80 text-[10px] font-semibold tracking-wider uppercase mt-0.5">
                            CLASS XII
                          </p>
                        </div>
                      </div>
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious className="-left-5 bg-white border-[#EDE9F5] text-[#2B1E54] shadow-md hover:bg-[#F8F5FD]" />
              <CarouselNext className="-right-5 bg-white border-[#EDE9F5] text-[#2B1E54] shadow-md hover:bg-[#F8F5FD]" />
            </Carousel>
          </div>
        </div>

        {/* Notable Academic & Co-Curricular Accomplishments */}
        <div className="mt-16 lg:mt-24 bg-[#FCFAFF] border border-[#F2EFF8] rounded-3xl p-6 sm:p-10 lg:p-12 shadow-[0_10px_40px_-15px_rgba(43,30,84,0.05)]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <span className="inline-block px-3.5 py-1 rounded-full bg-[#EFE9F9] text-[#4C3D75] text-[10px] font-bold tracking-wider uppercase mb-3">
                STUDENT ACHIEVEMENTS
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#2B1E54] tracking-tight">
                Notable Academic &amp; Co-Curricular Accomplishments
              </h3>
            </div>

            <Link
              href="/toppers"
              className="inline-flex items-center gap-2 bg-[#3B236E] hover:bg-[#2B1E54] text-white text-xs sm:text-sm font-semibold px-6 py-3 rounded-full shadow-sm transition-colors shrink-0 self-start sm:self-auto"
            >
              <span>View All Toppers</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
            <div className="bg-white rounded-2xl p-6 border border-[#F2EFF8] shadow-[0_6px_24px_-8px_rgba(43,30,84,0.05)]">
              <div className="w-10 h-10 rounded-xl bg-[#EFE9F9] flex items-center justify-center mb-4">
                <Trophy className="w-5 h-5 text-[#4C3D75]" />
              </div>
              <h4 className="text-base font-extrabold text-[#2B1E54] mb-2">
                Consistent CBSE Board Excellence
              </h4>
              <p className="text-xs sm:text-sm text-[#5A5570] leading-relaxed">
                Our Class X and Class XII students consistently achieve strong
                board results with high distinctions across Science, Commerce,
                and Humanities streams.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-[#F2EFF8] shadow-[0_6px_24px_-8px_rgba(43,30,84,0.05)]">
              <div className="w-10 h-10 rounded-xl bg-[#FEF1F1] flex items-center justify-center mb-4">
                <Medal className="w-5 h-5 text-[#F15A5A]" />
              </div>
              <h4 className="text-base font-extrabold text-[#2B1E54] mb-2">
                Olympiads &amp; Academic Competitions
              </h4>
              <p className="text-xs sm:text-sm text-[#5A5570] leading-relaxed">
                Students actively participate and earn recognition in regional
                and national science, mathematics, debate, and quiz
                competitions.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-[#F2EFF8] shadow-[0_6px_24px_-8px_rgba(43,30,84,0.05)]">
              <div className="w-10 h-10 rounded-xl bg-[#EFE9F9] flex items-center justify-center mb-4">
                <Award className="w-5 h-5 text-[#4C3D75]" />
              </div>
              <h4 className="text-base font-extrabold text-[#2B1E54] mb-2">
                Sports &amp; Cultural Honours
              </h4>
              <p className="text-xs sm:text-sm text-[#5A5570] leading-relaxed">
                Representing Beersheba Ranikhet at inter-school and
                district-level athletics, team sports, music, and cultural
                festivals.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ToppersResult;
