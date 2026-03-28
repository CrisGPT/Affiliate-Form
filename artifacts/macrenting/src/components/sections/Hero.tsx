import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";
import { useModal } from "@/components/ModalContext";

export function Hero() {
  const { openAffiliateModal } = useModal();
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 1000], [0, 200]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <section className="relative min-h-screen flex items-center pt-20 hero-pattern overflow-hidden">
      {/* Background Orbs */}
      <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-primary/15 blur-[120px] rounded-full pointer-events-none"></div>
      <div className="absolute bottom-[-10%] left-[-10%] w-[400px] h-[400px] bg-accent/10 blur-[100px] rounded-full pointer-events-none"></div>
      
      <motion.div 
        style={{ y: y1 }}
        className="container mx-auto px-6 md:px-8 relative z-10"
      >
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <h1 className="text-6xl sm:text-7xl md:text-9xl font-black leading-none mb-8 tracking-tighter text-white">
              Mac<span className="text-primary drop-shadow-[0_0_30px_rgba(0,212,255,0.3)]">Renting</span>
            </h1>
          </motion.div>

          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-2xl leading-relaxed"
          >
            Elevamos los estándares en arrendamiento de maquinaria y consultoría técnica. Soluciones robustas para proyectos de alto impacto.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col sm:flex-row gap-5"
          >
            <button 
              onClick={openAffiliateModal}
              className="bg-primary text-primary-foreground px-10 py-5 rounded-2xl font-black text-lg flex items-center justify-center group hover:shadow-[0_0_30px_rgba(0,212,255,0.4)] hover:scale-105 transition-all duration-400"
            >
              AFILIARSE
              <ArrowRight className="ml-3 group-hover:translate-x-2 transition-transform" size={24} />
            </button>
            <a 
              href="#tools"
              className="border-2 border-accent text-accent px-10 py-5 rounded-2xl font-black text-lg flex items-center justify-center hover:bg-accent hover:text-accent-foreground hover:scale-105 transition-all duration-400"
            >
              CATÁLOGO
            </a>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div 
        style={{ opacity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50 flex flex-col items-center animate-bounce"
      >
        <span className="text-sm font-semibold tracking-widest uppercase mb-2">Descubrir</span>
        <ChevronDown size={24} />
      </motion.div>
    </section>
  );
}
