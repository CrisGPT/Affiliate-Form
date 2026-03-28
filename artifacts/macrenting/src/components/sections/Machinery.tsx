import { motion } from "framer-motion";

export function Machinery() {
  const categories = [
    {
      num: "01",
      title: "Maquinaria Pesada",
      desc: "Excavación, carga y movimiento de tierra de alta capacidad."
    },
    {
      num: "02",
      title: "Equipos de Elevación",
      desc: "Plataformas tijera, brazos articulados y soluciones telescópicas."
    },
    {
      num: "03",
      title: "Sistemas Energéticos",
      desc: "Generadores de alto rendimiento y torres de iluminación LED."
    }
  ];

  return (
    <section id="tools" className="py-32 relative bg-background">
      <div className="container mx-auto px-6 md:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl mb-24"
        >
          <h2 className="text-5xl md:text-7xl font-black mb-8 tracking-tighter text-white">
            Herramientas & <br/>
            <span className="text-primary drop-shadow-[0_0_20px_rgba(0,212,255,0.2)]">Maquinaria</span>
          </h2>
          <div className="h-2 w-32 bg-accent rounded-full"></div>
        </motion.div>

        <div className="space-y-4">
          {categories.map((cat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="relative pl-8 md:pl-16 py-12 flex flex-col md:flex-row md:items-center justify-between border-b border-white/5 group hover:bg-white/[0.02] transition-colors rounded-3xl"
            >
              <div className="absolute left-0 top-0 w-1.5 h-0 bg-accent group-hover:h-full transition-all duration-500 rounded-full"></div>
              
              <div className="flex-1 flex flex-col md:flex-row md:items-center gap-6 md:gap-12">
                <span className="text-7xl md:text-8xl font-black text-outline block opacity-40 group-hover:opacity-100 group-hover:text-primary transition-all duration-500 drop-shadow-xl">
                  {cat.num}
                </span>
                <h4 className="text-3xl md:text-4xl font-bold text-white group-hover:text-accent transition-colors duration-300">
                  {cat.title}
                </h4>
              </div>
              <p className="text-muted-foreground md:max-w-sm mt-6 md:mt-0 text-xl italic font-light group-hover:text-white/80 transition-colors">
                {cat.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
