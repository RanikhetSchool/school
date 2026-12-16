import React from "react";

interface FacilityItem {
  id: string;
  title: string;
  description: string;
  images: [string, string, string];
}

const FACILITIES: FacilityItem[] = [
  {
    id: "library",
    title: "Library",
    description:
      "Our school library houses over 3,000 books covering academics, literature, reference materials, and competitive exam guides, along with daily newspapers and periodicals. With comfortable reading spaces, knowledgeable library staff, and regular book updates, it provides a quiet, welcoming environment that fosters independent study and a lifelong love of reading.",
    images: [
      "/assets/image/lib r.jpg",
      "/assets/image/lib r 1.jpg",
      "/assets/image/lib r 2.jpg",
    ],
  },
  {
    id: "laboratory",
    title: "Laboratory",
    description:
      "The school boasts well-equipped science laboratories for Physics, Chemistry, and Biology that form an integral part of our curriculum. Designed to support hands-on, inquiry-driven learning under faculty supervision, these laboratories allow students to conduct practical experiments that deepen their understanding of scientific concepts.",
    images: [
      "/assets/image/lab r.jpg",
      "/assets/image/lab r 1.jpg",
      "/assets/image/lab r 2.jpg",
    ],
  },
  {
    id: "computer-lab",
    title: "Computer Lab",
    description:
      "Featuring a spacious workstation area complemented by a dedicated computer lecture room, our computer lab provides students with ample hands-on experience. Equipped with modern hardware, updated software, and a regularly refreshed IT syllabus, the lab prepares learners with the technological fluency needed for today's digital world.",
    images: [
      "/assets/image/computer r.jpg",
      "/assets/image/comp r 1.jpg",
      "/assets/image/comp r 2.jpg",
    ],
  },
  {
    id: "school-bus",
    title: "School Bus Facility",
    description:
      "Our school bus network covers thoughtfully planned routes and stops across Ranikhet for a safe, convenient daily commute. Route change requests from parents are considered whenever feasible without inconveniencing other riders. Buses operate strictly on schedule—students are requested to arrive 5 minutes before pickup, as buses cannot wait for latecomers.",
    images: [
      "/assets/image/bus r.jpg",
      "/assets/image/bus r 1.jpg",
      "/assets/image/bus 2 r.jpg",
    ],
  },
  {
    id: "music-room",
    title: "Music Room",
    description:
      "Designed with acoustic considerations to minimize sound reflections and enhance rehearsal quality, our music room gives students a welcoming space to explore vocal and instrumental training. Equipped with pianos, keyboards, guitars, drums, and sturdy music stands, it supports both regular practice and stage performances.",
    images: [
      "/assets/image/music r.jpg",
      "/assets/image/music r 1.jpg",
      "/assets/image/music r 2.jpg",
    ],
  },
  {
    id: "art-room",
    title: "Art Room",
    description:
      "Our bright, well-organized art room gives students the tools, workspace, and creative guidance to bring their ideas to life. From sketching and painting to seasonal crafts and exhibition projects, the studio encourages imagination, visual expression, fine motor skills, and artistic confidence across every grade.",
    images: [
      "/assets/image/art r.jpg",
      "/assets/image/art r 1.jpg",
      "/assets/image/art r 2.jpg",
    ],
  },
];

const Facilities = () => {
  return (
    <section className="bg-[#FAF8FD] py-14 sm:py-16 lg:py-20">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
        {/* Centered Header */}
        <header className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#2B1E54] tracking-tight">
            Our School Facilities
          </h1>
          <div className="w-14 h-[3px] bg-[#E83A3A] rounded-full mx-auto mt-3.5 mb-4" />
          <p className="text-sm sm:text-base text-[#5A5570] leading-relaxed">
            Explore the modern facilities we offer to enhance the learning
            experience of our students
          </p>
        </header>

        {/* Alternating Facility Cards */}
        <div className="space-y-8 sm:space-y-10">
          {FACILITIES.map((facility, index) => {
            const isReversed = index % 2 === 1;
            const [primaryImg, secondaryImgOne, secondaryImgTwo] =
              facility.images;

            return (
              <article
                key={facility.id}
                className="bg-white rounded-xl overflow-hidden shadow-[0_8px_30px_rgba(43,30,84,0.07)] border border-[#F0ECF8] grid grid-cols-1 md:grid-cols-2"
              >
                {/* Photo Collage Half */}
                <div
                  className={`grid grid-cols-2 gap-1 bg-white ${
                    isReversed ? "md:order-2" : "md:order-1"
                  }`}
                >
                  <div className="col-span-2 aspect-[16/9] overflow-hidden bg-[#ECE7F4]">
                    <img
                      src={primaryImg}
                      alt={`${facility.title} main view`}
                      loading={index === 0 ? "eager" : "lazy"}
                      {...(index === 0
                        ? ({ fetchPriority: "high" } as Record<string, string>)
                        : {})}
                      className="block w-full h-full object-cover"
                    />
                  </div>
                  <div className="aspect-[16/9] overflow-hidden bg-[#ECE7F4]">
                    <img
                      src={secondaryImgOne}
                      alt={`${facility.title} view 2`}
                      loading="lazy"
                      className="block w-full h-full object-cover"
                    />
                  </div>
                  <div className="aspect-[16/9] overflow-hidden bg-[#ECE7F4]">
                    <img
                      src={secondaryImgTwo}
                      alt={`${facility.title} view 3`}
                      loading="lazy"
                      className="block w-full h-full object-cover"
                    />
                  </div>
                </div>

                {/* Text Content Half */}
                <div
                  className={`flex flex-col justify-center px-7 py-8 sm:px-10 sm:py-10 lg:px-14 lg:py-12 ${
                    isReversed ? "md:order-1" : "md:order-2"
                  }`}
                >
                  <div className="flex items-center gap-3.5 mb-4">
                    <span
                      aria-hidden="true"
                      className="w-1 h-7 sm:h-8 bg-[#E83A3A] rounded-full shrink-0"
                    />
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-[#2B1E54] tracking-tight">
                      {facility.title}
                    </h2>
                  </div>
                  <p className="text-sm sm:text-base lg:text-[17px] text-[#5A5570] leading-[1.75]">
                    {facility.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Facilities;
