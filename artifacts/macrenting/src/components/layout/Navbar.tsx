import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useModal } from "@/components/ModalContext";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { openAffiliateModal } = useModal();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Empresa", href: "#about" },
    { name: "Maquinaria", href: "#tools" },
  ];

  return (
    <nav
      className={cn(
        "fixed top-0 w-full z-50 transition-all duration-300",
        isScrolled ? "glass py-4 shadow-lg shadow-black/20" : "bg-transparent py-6"
      )}
    >
      <div className="container mx-auto px-6 md:px-8 flex justify-between items-center">
        {/* Logo */}
        <a href="#" className="text-3xl font-extrabold tracking-tighter text-white">
          <span className="text-primary">MAC</span>RENTING
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex space-x-8 items-center font-semibold text-sm tracking-wide">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-white/80 hover:text-primary transition-colors"
            >
              {link.name}
            </a>
          ))}
          <button
            onClick={openAffiliateModal}
            className="bg-accent text-accent-foreground px-6 py-2.5 rounded-lg font-bold hover:shadow-[0_0_20px_rgba(251,191,36,0.4)] hover:scale-105 transition-all duration-300"
          >
            Afiliarse
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden text-white p-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full glass-dark border-t border-white/10 py-6 px-8 flex flex-col space-y-6 md:hidden"
          >
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-white/90 text-lg font-semibold hover:text-primary transition-colors"
              >
                {link.name}
              </a>
            ))}
            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                openAffiliateModal();
              }}
              className="bg-accent text-accent-foreground w-full py-4 rounded-xl font-bold text-lg"
            >
              Afiliarse
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
