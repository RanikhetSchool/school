import Banner from "@/components/banner";
import Branches from "@/components/branches";
import FounderMessage from "@/components/message/founder-message";
import Video from "@/components/video";
import React from "react";

const page = () => {
  return (
    <>
      <Banner
        title="Message"
        description="Beershiva - Ranikhet"
        source="/assets/image/aboutImage.jpg"
      />
      <FounderMessage />
      <Branches />
      <Video source="/assets/image/rnikhet.mp4" />
    </>
  );
};

export default page;
