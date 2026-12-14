//@ts-nocheck
import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

type EventsProps = {
  blogs: Blog[];
  events: Event[];
};

const Events = ({ blogs, events }: EventsProps) => {
  return (
    <section className="bg-[#EAE2F8] py-16 lg:py-24">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Left Column: News & Events */}
        <div className="lg:col-span-7">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#2B1E54] tracking-tight">
              News &amp; Events
            </h2>
            <Link
              href="/news-event"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#2B1E54] hover:text-[#F15A5A] transition-colors"
            >
              <span>View All</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <Carousel opts={{ align: "start" }} className="w-full">
            <CarouselContent className="-ml-4">
              {blogs?.map((blog) => (
                <CarouselItem key={blog?.id} className="pl-4 md:basis-1/2">
                  <div className="bg-white rounded-2xl overflow-hidden shadow-[0_10px_30px_-10px_rgba(43,30,84,0.08)] flex flex-col h-full">
                    <div className="aspect-[16/10] w-full overflow-hidden bg-gray-100">
                      <img
                        src={blog?.mainImage?.url}
                        alt={blog?.title || "News & Event"}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-5 flex flex-col justify-between flex-1">
                      <div>
                        <Link href={`/blog/${blog?.slug}`}>
                          <h3 className="text-sm sm:text-[15px] font-bold text-[#2B1E54] hover:text-[#F15A5A] leading-snug line-clamp-2 transition-colors">
                            {blog?.title}
                          </h3>
                        </Link>
                        <p className="text-xs text-[#6B6580] mt-2 line-clamp-1">
                          {blog?.shortDesc}
                        </p>
                      </div>
                      <Link
                        href={`/blog/${blog?.slug}`}
                        className="mt-4 inline-flex items-center gap-1 text-[11px] font-bold tracking-wider uppercase text-[#F15A5A] hover:text-[#d94343] transition-colors"
                      >
                        <span>READ MORE</span>
                        <ArrowRight className="w-3 h-3" />
                      </Link>
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <div className="flex justify-end gap-2 mt-4">
              <CarouselPrevious className="static translate-y-0 w-9 h-9 rounded-full bg-white border-[#EDE9F5] text-[#2B1E54] shadow-sm hover:bg-[#F8F5FD]" />
              <CarouselNext className="static translate-y-0 w-9 h-9 rounded-full bg-white border-[#EDE9F5] text-[#2B1E54] shadow-sm hover:bg-[#F8F5FD]" />
            </div>
          </Carousel>
        </div>

        {/* Right Column: Upcoming Events */}
        <div className="lg:col-span-5">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#2B1E54] tracking-tight mb-6">
            Upcoming Events
          </h2>

          <div className="bg-white rounded-2xl p-4 sm:p-5 shadow-[0_10px_30px_-10px_rgba(43,30,84,0.08)] max-h-[400px] overflow-y-auto space-y-2.5">
            {events?.map((event) => (
              <div
                key={event?.id}
                className="flex items-center gap-3.5 p-2.5 rounded-xl border border-[#F2EFF8] hover:border-[#E2DBF2] transition-colors"
              >
                <span className="bg-[#F4ED2A] text-[#2B1E54] text-xs font-bold px-3 py-1.5 rounded-full shrink-0">
                  {event?.day}
                </span>
                <p className="text-xs sm:text-sm font-semibold text-[#2B1E54] truncate">
                  {event?.eventName}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Events;
