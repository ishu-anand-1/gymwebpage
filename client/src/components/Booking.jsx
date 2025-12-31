import { Star } from "lucide-react";
import bookingImg from "../assets/images/join.webp"; // Correct way to import images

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
    <>
      {/* Testimonials Section */}
      
      {/* Booking Section (Image + Text) */}
      <section className="py-32 px-8 bg-[#E5E4D7]">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 items-center gap-12">
          {/* Text */}
          <div className="text-center md:text-left">
            <h2 className="font-serif text-5xl mb-6">
              Book Your Class With FlowMorph
            </h2>
            <p className="text-gray-700 mb-6">
              Give it a try, our first class is free!
            </p>
            <button className="bg-[#5F6D45] text-white px-8 py-3 rounded-full hover:bg-[#3F4A2C] transition">
              Book A Class
            </button>
          </div>

          {/* Image */}
          <div className="flex justify-center md:justify-end">
            <img
              src={bookingImg}
              alt="Book a class"
              className="rounded-3xl w-full max-w-md object-cover shadow-lg"
            />
          </div>
        </div>
      </section>
    </>
  );
}
