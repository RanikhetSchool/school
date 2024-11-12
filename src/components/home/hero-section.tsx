import React from "react";
import Slider from "../swiper/slider";

const HeroSection = () => {
  const src = [
    {
      url: "/assets/image/you learn.jpg",
      heading: "WELCOME TO BEERSHIVA SCHOOL (RANIKHET)",
      content: "We provide a nurturing environment for academic excellence.",
    },
    {
      url: "/assets/image/you evolve.jpg",
      heading: "WELCOME TO BEERSHIVA SCHOOL (RANIKHET)",
      content:
        "Our innovative teaching methods help students thrive in a changing world.",
    },
    {
      url: "/assets/image/you grow.jpg",
      heading: "WELCOME TO BEERSHIVA SCHOOL (RANIKHET)",
      content: "We foster holistic development for lifelong success.",
    },
  ];
  return (
    <section>
      <Slider source={src} />
    </section>
  );
};

export default HeroSection;
