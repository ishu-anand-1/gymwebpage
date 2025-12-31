import { motion } from "framer-motion";
import {
  StretchHorizontal,
  Activity,
  HeartPulse,
  ShieldCheck,
} from "lucide-react";

export default function Benefits() {
  return (
    <section className="relative bg-[#5F6D45] overflow-hidden">

      {/* FLAT WAVE DIVIDER */}
      <div className="absolute top-0 left-0 w-full leading-none">
        <svg
          viewBox="0 0 1440 60"
          preserveAspectRatio="none"
          className="w-full h-[60px]"
        >
          <path
            d="M0,25 C240,40 480,10 720,18 960,26 1200,40 1440,22 L1440,0 L0,0 Z"
            fill="#E5E4D7"
          />
        </svg>
      </div>

      {/* CONTENT */}
      <div className="relative pt-24 md:pt-32 pb-24 md:pb-40 max-w-7xl mx-auto px-6 lg:px-20 text-white">

        {/* HEADING */}
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-center mb-16 md:mb-28"
        >
          Benefits Of Pilates
        </motion.h2>

        {/* GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 sm:gap-x-12 gap-y-12 md:gap-y-20">

          <Benefit
            icon={StretchHorizontal}
            title="Increased Flexibility & Mobility"
            text="Enhance joint range and fluid movement through controlled Pilates flow."
          />

          <Benefit
            icon={Activity}
            title="Stronger Core & Better Posture"
            text="Build deep core stability that supports balance and alignment."
          />

          <Benefit
            icon={HeartPulse}
            title="Reduced Stress & Tension"
            text="Slow, mindful movement calms the body and nervous system."
          />

          <Benefit
            icon={ShieldCheck}
            title="Injury Recovery & Prevention"
            text="Low-impact strengthening designed to protect and restore the body."
          />
        </div>
      </div>
    </section>
  );
}

/* -------------------------
   BENEFIT ITEM
-------------------------- */
function Benefit({ icon: Icon, title, text }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="flex flex-col items-center text-center max-w-xs mx-auto px-4 sm:px-0"
    >
      {/* ICON */}
      <Icon
        size={36}
        strokeWidth={1.2}
        className="mb-6 md:mb-10 text-white"
      />

      {/* TITLE */}
      <h3 className="font-serif text-lg sm:text-xl md:text-xl mb-3 md:mb-5 leading-snug">
        {title}
      </h3>

      {/* DESCRIPTION */}
      <p className="text-sm sm:text-base text-white/80 leading-relaxed">
        {text}
      </p>
    </motion.div>
  );
}
