import { motion } from "framer-motion";

export function Specialists() {
  const specialists = [
    {
      name: "Ing. Roberto Méndez",
      role: "Líder en Operaciones Pesadas",
      desc: "Más de 20 años optimizando procesos de minería y construcción civil en entornos extremos.",
      image: `${import.meta.env.BASE_URL}images/specialist-1.png`,
      glow: "bg-primary"
    },
    {
      name: "Lic. Elena Foster",
      role: "Consultora de Logística B2B",
      desc: "Estratega experta en cadena de suministro y gestión eficiente de activos tecnológicos industriales.",
      image: `${import.meta.env.BASE_URL}images/specialist-2.png`,
      glow: "bg-accent"
    }
  ];

  return (
    <section className="py-32 bg-card relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-white/5 rounded-full pointer-events-none"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1200px] h-[1200px] border border-white/[0.02] rounded-full pointer-events-none"></div>

      <div className="container mx-auto px-6 md:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl font-extrabold text-center mb-24 tracking-tight text-white">
            Cuerpo de <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Especialistas</span>
          </h2>
        </motion.div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 max-w-6xl mx-auto">
          {specialists.map((person, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.2 }}
              className="flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-8 group"
            >
              <div className="relative shrink-0">
                <div className={`absolute inset-0 ${person.glow} blur-2xl opacity-20 group-hover:opacity-40 rounded-full transition-opacity duration-500`}></div>
                <img 
                  src={person.image} 
                  alt={person.name} 
                  className="w-40 h-40 md:w-48 md:h-48 rounded-3xl object-cover relative z-10 grayscale border-2 border-white/10 group-hover:grayscale-0 group-hover:border-white/30 transition-all duration-500 shadow-2xl"
                />
              </div>
              <div className="flex-1 pt-2">
                <h3 className="text-3xl font-bold text-white mb-2">{person.name}</h3>
                <p className={`text-lg font-semibold mb-4 ${idx === 0 ? 'text-primary' : 'text-accent'}`}>
                  {person.role}
                </p>
                <p className="text-muted-foreground text-lg leading-relaxed">
                  {person.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
