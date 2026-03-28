import { motion } from "framer-motion";
import { Layers, Handshake, GraduationCap } from "lucide-react";

export function About() {
  const cards = [
    {
      title: "Catálogo Premium",
      description: "Acceso a la flota más moderna y diversificada del mercado, lista para despliegue inmediato en cualquier terreno.",
      icon: Layers,
      color: "text-primary",
      bg: "bg-primary/10"
    },
    {
      title: "Proveedores",
      description: "Alianzas estratégicas con fabricantes globales para asegurar calidad inigualable y soporte técnico superior.",
      icon: Handshake,
      color: "text-accent",
      bg: "bg-accent/10"
    },
    {
      title: "Entrenamiento",
      description: "Programas de certificación y capacitación continua para operadores y equipos de ingeniería en campo.",
      icon: GraduationCap,
      color: "text-primary",
      bg: "bg-primary/10"
    }
  ];

  return (
    <section id="about" className="py-32 bg-card relative z-20">
      <div className="container mx-auto px-6 md:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="flex flex-col md:flex-row justify-between items-end mb-24"
        >
          <div>
            <span className="text-accent font-bold tracking-[0.3em] uppercase mb-4 block">Excelencia Operativa</span>
            <h2 className="text-5xl md:text-6xl font-extrabold tracking-tighter text-white">Sobre la empresa</h2>
          </div>
          <p className="text-muted-foreground text-lg max-w-md mt-6 md:mt-0 leading-relaxed">
            Líderes indiscutibles en el ecosistema de renta y capacitación técnica industrial a nivel global.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {cards.map((card, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className="glass p-10 rounded-[32px] group hover:bg-white/5 hover:border-primary/30 hover:-translate-y-2 transition-all duration-500"
            >
              <div className={`mb-8 p-5 ${card.bg} inline-block rounded-2xl group-hover:scale-110 transition-transform duration-500`}>
                <card.icon className={`${card.color}`} size={36} strokeWidth={2} />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-white group-hover:text-primary transition-colors">{card.title}</h3>
              <p className="text-muted-foreground leading-relaxed text-lg">{card.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
