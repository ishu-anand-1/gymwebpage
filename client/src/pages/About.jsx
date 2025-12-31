import Booking from "../components/Booking";
import Footer from "../components/Footer";

// Images
import aboutMainImg from "../assets/images/gym3.webp";
import aboutSideImg from "../assets/images/gym4.webp";

export default function About() {
  return (
    <div className="bg-[#EFEDE3] overflow-hidden">

      {/* ================= ABOUT HERO ================= */}
      <section className="relative pt-28 md:pt-40 pb-32 md:pb-40">

        {/* Subtitle */}
        <p className="text-center text-sm tracking-wide text-black/70 mb-12 px-6">
          Everything you need to know about FlowMorph
        </p>

        {/* Big overlay title — ONLY overlap allowed */}
        <h1
          className="
            absolute
            top-[110px] md:top-[180px]
            left-1/2 -translate-x-1/2
            z-20
            font-serif
            text-[72px] sm:text-[96px] md:text-[140px]
            text-[#5F6D45]/25
            leading-none
            pointer-events-none
            select-none
            whitespace-nowrap
          "
        >
          About Us
        </h1>

        {/* Grid */}
        <div
          className="
            relative z-10
            max-w-7xl mx-auto
            px-6 md:px-10
            grid grid-cols-1 lg:grid-cols-3
            gap-16 md:gap-20 lg:gap-24
            items-center
          "
        >

          {/* LEFT TEXT */}
          <div className="text-center lg:text-left">
            <h3 className="font-serif text-2xl text-[#5F6D45] mb-6 leading-snug">
              Transform Your Body & Movement With Pilates
            </h3>

            <p className="text-sm leading-7 max-w-sm mx-auto lg:mx-0 text-black/70">
              At FlowMorph, we believe in mindful, controlled movement that
              supports your body’s natural flow. Join us and discover how Pilates
              can reshape not just your body, but your overall well-being.
            </p>
          </div>

          {/* CENTER IMAGE */}
          <div className="flex justify-center relative">
            <img
              src={aboutMainImg}
              alt="Pilates studio"
              className="
                w-full max-w-sm md:max-w-md
                h-[420px] md:h-[520px]
                object-cover
                rounded-[40px]
              "
            />
          </div>

          {/* RIGHT CONTENT */}
          <div className="space-y-8 text-center lg:text-left">
            <img
              src={aboutSideImg}
              alt="Pilates detail"
              className="
                w-36 h-36
                object-cover
                rounded-3xl
                mx-auto lg:mx-0
              "
            />

            <p className="text-sm leading-7 text-black/70 max-w-sm mx-auto lg:mx-0">
              Welcome to FlowMorph, where movement meets transformation. Our
              Pilates sessions are designed to help you build strength, improve
              posture, and move with ease.
            </p>

            <button
              className="
                bg-[#6B7E3F]
                hover:bg-[#5F6D45]
                transition
                text-white
                px-8 py-3
                rounded-full
              "
            >
              Our Instructors
            </button>
          </div>

        </div>
      </section>

      {/* ================= PHILOSOPHY ================= */}
      <section className="py-28 md:py-40 text-center px-6">

        <h2 className="font-serif text-4xl md:text-5xl text-[#5F6D45] mb-8">
          Our Philosophy
        </h2>

        <p className="max-w-2xl mx-auto text-sm leading-7 text-black/70 mb-20">
          FlowMorph was founded with a simple vision: to help people move better,
          feel stronger, and live with more ease.
        </p>

        <div
          className="
            max-w-6xl mx-auto
            grid grid-cols-1 md:grid-cols-3
            gap-16 md:gap-20
          "
        >
          {[
            {
              title: "Mind & Body Connection",
              text: "Pilates is about awareness, breath, and control.",
            },
            {
              title: "Personalised Approach",
              text: "Each class is tailored to your needs.",
            },
            {
              title: "Mindful Movement",
              text: "Precision and flow support your natural rhythm.",
            },
          ].map((item, i) => (
            <div key={i}>
              <h4 className="font-serif text-xl text-[#5F6D45] mb-4">
                {item.title}
              </h4>
              <p className="text-sm text-black/70 leading-7">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ================= EXTRA SECTIONS ================= */}
      <Booking />
      <Footer />

    </div>
  );
}
