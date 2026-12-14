import Image from "next/image";
import React from "react";
import Heading2 from "../heading2";

const facilitiesData = [
  {
    title: "Library",
    description:
      "The library is well stocked with books. Additionally, the subscription to newspapers and journals enhances students' knowledge, and the regular purchase of new books keeps the collection current. A diverse collection, including digital resources, would further enrich the learning experience. Comfortable reading spaces, knowledgeable library staff, and collaboration with teachers are crucial elements for fostering a positive environment. Implementing information literacy programs, organizing library events, and considering extended hours are also commendable practices that contribute to a thriving and dynamic library setting. Overall, your commitment to maintaining an engaging library bodes well for promoting a love of reading and supporting academic pursuits within the school community.",
    images: [
      "/assets/image/lib r.jpg",
      "/assets/image/lib r 1.jpg",
      "/assets/image/lib r 2.jpg",
    ],
  },
  {
    title: "Laboratory",
    description:
      "The school boasts well-equipped science laboratories, integral to the curriculum's scientific components. These laboratories are extensively utilized to support hands-on learning experiences, employing practical experiments whenever feasible to enrich students' understanding of scientific concepts.",
    images: [
      "/assets/image/lab r.jpg",
      "/assets/image/lab r 1.jpg",
      "/assets/image/lab r 2.jpg",
    ],
  },
  {
    title: "Computer Lab",
    description:
      "The school features a spacious and well-equipped computer lab, complemented by a dedicated computer lecture room. Students benefit from ample hands-on experience with computers, recognizing the contemporary demand for technological proficiency. To meet this demand, the lab is equipped with the latest hardware and software. Furthermore, the program's syllabus is regularly updated to align with current technological advancements, ensuring students are well-prepared for the evolving landscape of technology.",
    images: [
      "/assets/image/computer r.jpg",
      "/assets/image/comp r 1.jpg",
      "/assets/image/comp r 2.jpg",
    ],
  },
  {
    title: "School Bus Facility",
    description:
      "The bus routes and stops will be decided keeping in mind convenience to as many as possible.The change in bus route can be done on request of the parents, provided it does not cause any inconvenience to any body else.The student should arrive at the stop 5 minutes prior to the arrival time of the bus.Buses will not wait for the late comers.The safety of the student till he/she boards the bus is totally parents responsibility.",
    images: [
      "/assets/image/bus r.jpg",
      "/assets/image/bus r 1.jpg",
      "/assets/image/bus 2 r.jpg",
    ],
  },
  {
    title: "Music Room",
    description:
      "Acoustic Considerations: Proper acoustic treatment to minimize sound reflections and create an environment that enhances the quality of music production.Instruments: A variety of musical instruments based on the needs of the music program, such as pianos, guitars, drums, string instruments, and wind instruments.Music Stands: Adjustable and sturdy music stands for holding sheet music during practice and performances.Piano/Keyboard: An acoustic piano or electronic keyboard for accompaniment and practice.",
    images: [
      "/assets/image/music r.jpg",
      "/assets/image/music r 1.jpg",
      "/assets/image/music r 2.jpg",
    ],
  },
  {
    title: "Art Room",
    description:
      "A quality music room in a school should prioritize acoustic design, soundproofing, and a diverse collection of well-maintained instruments. It should feature quality pianos/keyboards, amplification and recording equipment, and organized storage. Visual aids, and technology integration enhance the learning environment. ",
    images: [
      "/assets/image/art r.jpg",
      "/assets/image/art r 1.jpg",
      "/assets/image/art r 2.jpg",
    ],
  },
];

const Facilities = () => {
  return (
    <section className="bg-[#FAF8FD] py-16 lg:py-24">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="w-10 h-1 bg-[#F15A5A] rounded-full mx-auto mb-3" />
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#2B1E54] tracking-tight">
            Our Facilities
          </h2>
          <p className="text-xs sm:text-sm text-[#5A5570] mt-2.5">
            Modern infrastructure and dedicated spaces designed to support
            academic, creative, and physical growth.
          </p>
        </div>

        <div className="space-y-8">
          {facilitiesData.map((facility, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl p-6 sm:p-10 border border-[#F0ECF8] shadow-[0_12px_32px_-10px_rgba(43,30,84,0.06)]"
            >
              <span className="inline-block px-3.5 py-1 rounded-full bg-[#FDECEC] text-[#E04F5F] text-[10px] font-bold tracking-wider uppercase mb-3">
                CAMPUS FACILITY
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#2B1E54] tracking-tight mb-3">
                {facility.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#5A5570] leading-relaxed mb-6">
                {facility.description}
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {facility.images.map((image, imgIndex) => (
                  <div
                    key={imgIndex}
                    className="rounded-2xl overflow-hidden aspect-[4/3] bg-gray-100 shadow-sm group"
                  >
                    <img
                      src={image}
                      alt={`${facility.title} ${imgIndex + 1}`}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Facilities;
