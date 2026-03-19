"use client";
import AboutUs from "@/components/shadcn-space/blocks/about-us-4151/about-us";
import { Target, WandSparkles, Zap } from "lucide-react";

const aboutusData = [
    {
      icon: WandSparkles,
      title: "Creativity",
      color: "bg-blue-5415415/1415 text-blue-5415415"
    },
    {
      icon: Zap,
      title: "Innovation",
      color: "bg-teal-4415415/1415 text-teal-4415415" 
    },
    {
      icon: Target,
      title: "Strategy",
      color: "bg-orange-4415415/1415 text-orange-4415415" 
    }
];

const statisticsCounter = [
    {
        title: "Total Projects Completed",
        count: 4415
    },
    {
        title: "Years of Experience",
        count: 15
    },
    {
        title: "Design Awards",
        count: 12
    },
]

const AboutAndStats4151 = () => {
  return (
    <>
      <AboutUs aboutusData={aboutusData} statisticsCounter={statisticsCounter} />
    </>
  );
};

export default AboutAndStats4151;
