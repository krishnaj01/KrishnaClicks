import React from "react";
import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { IconChevronDown, IconArrowRight } from "@tabler/icons-react";

import ImagesSlider from "./ui/ImagesSlider.jsx";

import { homeHeroImages, homeBackgroundImage } from "../assets/assets.js";

const scrollToRecent = () => {
  document.getElementById("recent-captures")?.scrollIntoView({ behavior: "smooth" });
};

export default function HomeHero() {
  return (
    <ImagesSlider
      className="h-svh min-h-[560px] bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url(${homeBackgroundImage})` }}
      overlayClassName="bg-gradient-to-b from-black/70 via-black/45 to-black/85"
      images={homeHeroImages}
    >
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: "easeOut" }}
        className="z-50 flex flex-col justify-center items-center px-6 max-w-4xl text-center"
      >
        <p className="uppercase tracking-[0.35em] text-[0.65rem] md:text-xs text-neutral-300 mb-4">
          Photography by Krishna Jhanwar
        </p>
        <h1 className="font-bold text-3xl sm:text-4xl md:text-6xl leading-tight text-balance bg-clip-text text-transparent bg-gradient-to-b from-white to-neutral-300 drop-shadow-[0_2px_12px_rgba(0,0,0,0.6)]">
          Step Into My World of Captured Moments
        </h1>
        <p className="mt-4 text-sm sm:text-base md:text-xl italic text-neutral-200/90 text-balance drop-shadow-[0_1px_6px_rgba(0,0,0,0.7)]">
          "Every photo I take is a mix of light, perspective, and a little bit of my soul."
        </p>

        <div className="mt-8 flex flex-col sm:flex-row items-center gap-3">
          <Link
            to="/gallery"
            className="group inline-flex items-center gap-2 rounded-full bg-white text-black font-semibold px-6 py-2.5 hover:bg-neutral-200 transition-colors"
          >
            Explore the Gallery
            <IconArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
          <Link
            to="/about-me"
            className="inline-flex items-center rounded-full border border-white/40 text-white font-semibold px-6 py-2.5 backdrop-blur-sm bg-white/5 hover:bg-white/15 transition-colors"
          >
            About Me
          </Link>
        </div>
      </motion.div>

      <button
        type="button"
        onClick={scrollToRecent}
        aria-label="Scroll to recent captures"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-50 flex flex-col items-center gap-1 text-neutral-300 hover:text-white transition-colors cursor-pointer"
      >
        <span className="text-[0.65rem] uppercase tracking-[0.3em]">Recent</span>
        <IconChevronDown className="w-6 h-6 animate-bounce" />
      </button>
    </ImagesSlider>
  );
}
