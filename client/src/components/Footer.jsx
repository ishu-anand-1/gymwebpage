import footerImg from "../assets/images/join.webp";
import { Instagram, Linkedin, Facebook, X } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative bg-[#5F6D45] text-white">

      {/* ===== TOP WAVE ===== */}
      <div className="absolute top-0 left-0 w-full overflow-hidden leading-none">
        <svg
          viewBox="0 0 1440 140"
          preserveAspectRatio="none"
          className="w-full h-[140px]"
        >
          <path
            d="M0,60 C120,90 240,30 360,40 480,50 600,110 720,90 840,70 960,30 1080,35 1200,40 1320,70 1440,60 L1440,0 L0,0 Z"
            fill="#E5E4D7"
          />
        </svg>
      </div>

      {/* ===== JOIN COMMUNITY SECTION ===== */}
      <div className="relative pt-44 pb-32 max-w-7xl mx-auto px-8">
        <div className="grid md:grid-cols-2 gap-20 items-center">

          {/* Image */}
          <img
            src={footerImg}
            alt="Join our community"
            className="rounded-[32px] w-full max-w-md object-cover"
          />

          {/* Text + Form */}
          <div>
            <p className="text-sm text-white/80 mb-4">
              Sign Up for our newsletter, events, and discounts!
            </p>

            <h2 className="font-serif text-[52px] leading-tight mb-10">
              Join Our Community
            </h2>

            <div className="flex flex-col sm:flex-row gap-4 max-w-lg">
              <input
                type="email"
                placeholder="Email"
                className="flex-1 px-6 py-4 rounded-full text-black outline-none bg-[#EDECE2]"
              />
              <button className="bg-[#7A8F4B] hover:bg-[#6B7E3F] transition px-12 py-4 rounded-full">
                Sign Up
              </button>
            </div>
          </div>

        </div>
      </div>

      {/* ===== DIVIDER SPACE ===== */}
      <div className="h-24" />

      {/* ===== BOTTOM FOOTER ===== */}
      <div className="max-w-7xl mx-auto px-8 pb-20 grid md:grid-cols-4 gap-16">

        {/* Logo / About */}
        <div>
          <div className="w-32 h-32 bg-white rounded-xl mb-6" />
          <p className="text-sm text-white/80">
            Where movement meets transformation
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-serif text-xl mb-6">Quick Links</h4>
          <ul className="space-y-3 text-white/80">
            <li>About</li>
            <li>Classes</li>
            <li>Contact</li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-serif text-xl mb-6">Get In Touch</h4>
          <p className="text-white/80">contact@mysite.com</p>
          <p className="text-white/80 mt-2">123.456.78901</p>
        </div>

        {/* Social */}
        <div>
          <h4 className="font-serif text-xl mb-6">Follow</h4>
          <div className="flex gap-4 text-white/90">
            <Instagram />
            <Linkedin />
            <Facebook />
            <X />
          </div>
        </div>

      </div>

      {/* ===== COPYRIGHT ===== */}
      <div className="max-w-7xl mx-auto px-8 pb-10 text-sm text-white/70">
        ©2025. All rights reserved.
      </div>

    </footer>
  );
}
