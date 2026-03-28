import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { useModal } from "@/components/ModalContext";

export function Affiliate() {
  const { openAffiliateModal } = useModal();

  const benefits = [
    "Prioridad en reserva de equipos",
    "Consultoría técnica sin costo",
    "Tarifas preferenciales garantizadas"
  ];

  return (
    <section id="affiliate" className="py-32 relative overflow-hidden bg-background">
      {/* Dynamic Background Pattern */}
      <div className="absolute inset-0 opacity-20" style={{
        backgroundImage: `radial-gradient(circle at 50% 50%, rgba(251, 191, 36, 0.1) 0%, transparent 50%), radial-gradient(circle at 100% 0%, rgba(0, 212, 255, 0.15) 0%, transparent 50%)`
      }}></div>

      <div className="container mx-auto px-6 md:px-8 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-5xl mx-auto glass p-12 md:p-20 rounded-[3rem] border border-white/10 relative overflow-hidden"
        >
          {/* Internal Glow */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary/20 blur-[100px] rounded-full pointer-events-none"></div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
            <div>
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent font-bold text-sm uppercase tracking-wider mb-8">
                <span className="w-2 h-2 rounded-full bg-accent animate-pulse"></span>
                Acceso Exclusivo
              </span>
              <h2 className="text-4xl md:text-6xl font-black mb-6 text-white tracking-tight">
                Únete a la red <span className="text-primary">Premium</span>
              </h2>
              <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                Potencia la capacidad operativa de tu empresa. La afiliación te otorga acceso inmediato a nuestra red global de maquinaria.
              </p>
              
              <ul className="space-y-4 mb-10">
                {benefits.map((benefit, i) => (
                  <li key={i} className="flex items-center gap-3 text-white/90 text-lg">
                    <CheckCircle2 className="text-primary" size={24} />
                    {benefit}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col items-center justify-center p-10 bg-card/50 backdrop-blur-xl rounded-3xl border border-white/5">
              <p className="text-muted-foreground text-lg uppercase tracking-widest font-bold mb-2">Costo de Membresía</p>
              <div className="flex items-end gap-2 mb-8">
                <span className="text-7xl font-black text-white">$0</span>
                <span className="text-2xl text-accent font-bold pb-2">/ hoy</span>
              </div>
              <p className="text-center text-white/60 mb-10 text-sm">
                * Promoción válida por tiempo limitado. Sin compromisos ocultos.
              </p>
              
              <button 
                onClick={openAffiliateModal}
                className="w-full bg-gradient-to-r from-primary to-[#00a8cc] text-primary-foreground px-8 py-6 rounded-2xl font-black text-xl flex items-center justify-center group hover:shadow-[0_10px_40px_rgba(0,212,255,0.4)] hover:scale-105 transition-all duration-400"
              >
                AFILIARSE AHORA
                <ArrowRight className="ml-3 group-hover:translate-x-2 transition-transform" size={24} />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
