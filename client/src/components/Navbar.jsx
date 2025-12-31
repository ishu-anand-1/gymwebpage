import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [hidden, setHidden] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  // Hide on scroll down, show on scroll up
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > lastScrollY && window.scrollY > 100) {
        setHidden(true);
      } else {
        setHidden(false);
      }
      setLastScrollY(window.scrollY);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  return (
    <>
      {/* ================= NAVBAR ================= */}
      <motion.nav
        initial={{ y: 0 }}
        animate={{ y: hidden ? "-100%" : "0%" }}
        transition={{ duration: 0.35, ease: "easeInOut" }}
        className="
          fixed top-0 left-0 w-full z-50
          bg-[#EFEDE3]/90 backdrop-blur-md
          px-6 md:px-16 py-5
          flex justify-between items-center
          border-b border-black/5
        "
      >
        {/* LOGO → HOME */}
        <Link
          to="/"
          className="font-serif text-xl text-[#5F6D45] hover:opacity-70 transition"
        >
          FlowMorph
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex gap-12 text-sm tracking-wide">
          <Link to="/about" className="hover:opacity-60 transition">
            About
          </Link>
          <Link to="/" className="hover:opacity-60 transition">
            Classes
          </Link>
          <Link to="/" className="hover:opacity-60 transition">
            Contact
          </Link>
        </div>

        {/* Desktop Button */}
        <button className="hidden md:block bg-[#6B7E3F] text-white px-8 py-3 rounded-full hover:bg-[#5F6D45] transition">
          Book A Class
        </button>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden"
          onClick={() => setMenuOpen(true)}
        >
          <Menu size={28} />
        </button>
      </motion.nav>

      {/* ================= MOBILE MENU ================= */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#EFEDE3]"
          >
            <div className="flex justify-between items-center px-6 py-5">
              {/* LOGO → HOME (Mobile) */}
              <Link
                to="/"
                onClick={() => setMenuOpen(false)}
                className="font-serif text-xl text-[#5F6D45]"
              >
                FlowMorph
              </Link>

              <button onClick={() => setMenuOpen(false)}>
                <X size={28} />
              </button>
            </div>

            <div className="flex flex-col items-center gap-10 mt-24 text-lg">
              <Link
                to="/about"
                onClick={() => setMenuOpen(false)}
                className="hover:opacity-60 transition"
              >
                About
              </Link>
              <Link
                to="/"
                onClick={() => setMenuOpen(false)}
                className="hover:opacity-60 transition"
              >
                Classes
              </Link>
              <Link
                to="/"
                onClick={() => setMenuOpen(false)}
                className="hover:opacity-60 transition"
              >
                Contact
              </Link>

              <button className="mt-10 bg-[#6B7E3F] text-white px-10 py-4 rounded-full">
                Book A Class
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
