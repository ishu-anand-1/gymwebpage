import { motion } from "framer-motion";
import heroImg from "../assets/images/gym1.jpeg";

export default function Hero() {
  return (
    <section className="relative bg-[#E5E4D7] pt-28 md:pt-36 pb-32 md:pb-44 overflow-hidden">

      {/* SUBTITLE */}
      <p className="relative z-30 text-center text-xs md:text-sm tracking-wide mb-6 md:mb-8 text-black/70 px-6">
        Where movement meets transformation
      </p>

      {/* OVERLAY TITLE (hidden on small screens) */}
      <h1 className="
        hidden md:block
        absolute top-[180px] left-1/2 -translate-x-1/2
        z-20 font-serif
        text-[140px] text-olive/30
        leading-none pointer-events-none select-none
      ">
        FLOWMORPH
      </h1>

      {/* MAIN CONTENT */}
      <div className="relative max-w-7xl mx-auto px-6 md:px-10 mt-10 md:mt-40">

        {/* GRID */}
        <div className="
          grid grid-cols-1 md:grid-cols-12
          gap-16 md:gap-0
          items-center
        ">

          {/* LEFT TEXT */}
          <div className="
            md:col-span-4
            text-center md:text-left
            md:pr-10
            z-30
          ">
            <h3 className="
              font-serif
              text-3xl md:text-4xl
              leading-tight
              mb-5 md:mb-6
            ">
              Transform Your Body & Movement With Pilates
            </h3>

            <p className="text-sm text-black/70 mb-8 md:mb-10 max-w-md mx-auto md:mx-0">
              Personalised Pilates sessions designed to enhance strength,
              flexibility, and balance.
            </p>

            <button className="
              bg-[#5F6D45] text-white
              px-8 py-3
              rounded-full
              hover:bg-[#3F4A2C]
              transition
            ">
              Our Classes
            </button>
          </div>

          {/* CENTER IMAGE */}
          <div className="
            md:col-span-4
            flex justify-center
            relative z-20
          ">
            <motion.img
              src={heroImg}
              alt="Pilates training"
              className="
                w-[280px] h-[380px]
                md:w-[420px] md:h-[560px]
                object-cover
                rounded-3xl shadow-xl
              "
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            />
          </div>

          {/* RIGHT IMAGE (desktop only) */}
          <div className="
            hidden md:flex
            md:col-span-4
            justify-end
            relative z-20
          ">
            <motion.img
              src="https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e"
              alt="Pilates studio"
              className="
                w-[320px] h-[220px]
                object-cover
                rounded-3xl shadow-lg
                translate-y-28
              "
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.1, ease: "easeOut" }}
            />
          </div>

        </div>
      </div>
    </section>
  );
}
