import React from "react";
import Heading2 from "../heading2";
import VideoCard from "./video-card";

const Video = () => {
  return (
    <section className="container relative  bg-[#DED4F2] grid grid-cols-1 lg:grid-cols-2 pt-10 md:pt-20 pb-96 lg:pb-48">
      <div>
        <Heading2
          title="Leading School in City
Since 1994"
        />
        <p className="text-gray-600 my-5">
          Established in 1994, Beershiva School has been a leading educational
          institution in Ranikhet, renowned for academic excellence and holistic
          development.
        </p>
      </div>
      <div className=" flex justify-center ">
        <video
          src="/assets/image/rnikhet.mp4"
          muted
          height={500}
          width={500}
          className="  aspect-video object-center object-cover"
          autoPlay
          loop
        />
      </div>
      <div className="absolute lg:-bottom-24 -bottom-72 flex justify-evenly items-center w-full flex-wrap gap-2">
        <VideoCard
          title="Campus"
          desc="Continuously gathering information on our campus facilities"
          source="/assets/image/icon cool-icon-l19.svg"
        />
        <VideoCard
          title=" Teacher"
          desc=" Continuously gathering information on our teaching staff."
          source="/assets/image/icon cool-icon-l22.svg"
        />
        <VideoCard
          title="Library"
          desc="Continuously gathering information on our library resources"
          source="/assets/image/icon cool-icon-l25.svg"
        />
        <VideoCard
          title="Smart School"
          desc=" Continuously gathering information on our smart school initiatives."
          source="/assets/image/icon cool-icon-l28.svg"
        />
      </div>
    </section>
  );
};

export default Video;
