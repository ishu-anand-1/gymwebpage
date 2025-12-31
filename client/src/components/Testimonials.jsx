import { motion } from "framer-motion";
import { Star } from "lucide-react";

export default function Testimonials() {
  const testimonials = [
    {
      text: "FlowMorph has completely changed the way I move. I feel stronger, taller, and pain-free.",
      author: "Emily R.",
    },
    {
      text: "The best Pilates sessions I've ever had! The attention to detail and personalised guidance make all the difference.",
      author: "James L.",
    },
    {
      text: "A beautiful space, a welcoming instructor, and a practice that truly works. Highly recommend.",
      author: "Sarah K.",
    },
  ];

  return (
    <section className="py-24 md:py-32 bg-[#E5E4D7]">
      {/* Outer spacing container */}
      <div className="mx-4 sm:mx-6 md:mx-1 lg:mx-12 rounded-[48px]">

        {/* Rounded testimonials block */}
        <div className="bg-[#5F6D45] text-white rounded-[48px] py-24 px-6 md:px-12">

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-sm md:text-base tracking-wide mb-6 text-white/80 text-center"
          >
            Hear the experience of our happy clients
          </motion.p>

          {/* Heading */}
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-serif text-3xl sm:text-4xl md:text-[56px] leading-tight text-center mb-16"
          >
            Real People, Real Results
          </motion.h2>

          {/* Testimonials Row */}
          <div className="flex flex-col md:flex-row gap-12 md:gap-16 text-center">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="flex-1"
              >
                {/* Stars */}
                <div className="flex justify-center space-x-1 mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400" />
                  ))}
                </div>

                {/* Testimonial Text */}
                <p className="text-sm md:text-base leading-relaxed text-white/90 mb-1 px-2 sm:px-4">
                  "{testimonial.text}"
                </p>

                {/* Author */}
                <p className="font-semibold text-white/90 mt-1">
                  - {testimonial.author}
                </p>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
