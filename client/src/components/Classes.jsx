export default function Classes() {
  return (
    <section id="classes" className="bg-[#E5E4D7] pt-24 md:pt-40 pb-24 md:pb-32">

      {/* Heading */}
      <div className="max-w-5xl mx-auto text-center mb-16 md:mb-24 px-6">
        <p className="text-sm md:text-base text-black/60 mb-4">
          We offer a range of Pilates sessions to suit every level and goal:
        </p>
        <h2 className="font-serif text-3xl sm:text-4xl md:text-[56px] text-[#5F6D45] leading-tight">
          Our Classes
        </h2>
      </div>

      {/* GRID */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-x-8 md:gap-x-16 gap-y-16 md:gap-y-32 px-6 md:px-16">

        {/* LEFT – TOP */}
        <div className="flex flex-col items-center text-center">
          <img
            src="https://images.unsplash.com/photo-1593810451137-5dc55105dace"
            alt="Beginner Flow"
            className="w-full h-64 md:h-[320px] object-cover rounded-[32px] mb-6 md:mb-10"
          />
          <h3 className="font-serif text-xl sm:text-2xl text-[#5F6D45] mb-3 md:mb-4">
            Beginner Flow
          </h3>
          <p className="text-sm sm:text-base text-black/60 max-w-xs md:max-w-sm">
            Perfect for those new to Pilates, focusing on core stability and alignment.
          </p>
        </div>

        {/* RIGHT – TOP (OFFSET DOWN ON LAPTOP) */}
        <div className="flex flex-col items-center text-center sm:mt-0 mt-12 lg:translate-y-20">
          <img
            src="https://images.unsplash.com/photo-1575052814086-f385e2e2ad1b"
            alt="Mat Pilates"
            className="w-full h-64 md:h-[320px] object-cover rounded-[32px] mb-6 md:mb-10"
          />
          <h3 className="font-serif text-xl sm:text-2xl text-[#5F6D45] mb-3 md:mb-4">
            Mat Pilates
          </h3>
          <p className="text-sm sm:text-base text-black/60 max-w-xs md:max-w-sm">
            A full-body, floor-based workout using controlled movements.
          </p>
        </div>

        {/* LEFT – BOTTOM */}
        <div className="flex flex-col items-center text-center">
          <img
            src="https://images.unsplash.com/photo-1605296867304-46d5465a13f1"
            alt="Reformer Pilates"
            className="w-full h-64 md:h-[360px] object-cover rounded-[32px] mb-6 md:mb-10"
          />
          <h3 className="font-serif text-xl sm:text-2xl text-[#5F6D45] mb-3 md:mb-4">
            Reformer Pilates
          </h3>
          <p className="text-sm sm:text-base text-black/60 max-w-xs md:max-w-sm">
            Dynamic resistance-based training to improve strength and control.
          </p>
        </div>

        {/* RIGHT – BOTTOM */}
        <div className="flex flex-col items-center text-center">
          <img
            src="https://images.unsplash.com/photo-1599058917212-d750089bc07e"
            alt="Private Sessions"
            className="w-full h-56 md:h-[280px] object-cover rounded-[32px] mb-6 md:mb-10"
          />
          <h3 className="font-serif text-xl sm:text-2xl text-[#5F6D45] mb-3 md:mb-4">
            Private Sessions
          </h3>
          <p className="text-sm sm:text-base text-black/60 max-w-xs md:max-w-sm">
            One-on-one coaching for personalised progress.
          </p>
        </div>

      </div>
    </section>
  );
}
