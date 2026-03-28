import { Linkedin, Instagram, Twitter } from "lucide-react";

export function Footer() {
  return (
    <footer className="py-20 border-t border-white/5 bg-background relative overflow-hidden">
      {/* Decorative glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-64 bg-primary/5 blur-[120px] rounded-full pointer-events-none"></div>
      
      <div className="container mx-auto px-6 md:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-16">
          
          <div className="md:col-span-5">
            <p className="text-3xl font-black mb-6 tracking-tighter text-white">
              <span className="text-primary">MAC</span>RENTING
            </p>
            <p className="text-muted-foreground max-w-sm text-lg leading-relaxed">
              La infraestructura adecuada, en el momento preciso. Soluciones globales de arrendamiento de maquinaria pesada.
            </p>
          </div>

          <div className="md:col-span-4">
            <h4 className="text-lg font-bold mb-6 text-accent">Contacto</h4>
            <p className="text-2xl font-semibold mb-3 text-white">hola@macrenting.com</p>
            <a 
              href="#" 
              className="text-muted-foreground hover:text-primary transition-colors text-lg inline-flex items-center gap-2 group"
            >
              www.macrenting.com
              <span className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all">→</span>
            </a>
          </div>

          <div className="md:col-span-3 flex flex-col md:items-end">
            <h4 className="text-lg font-bold mb-6 text-white w-full md:text-right">Síguenos</h4>
            <div className="flex space-x-4 w-full md:justify-end">
              {[Linkedin, Instagram, Twitter].map((Icon, i) => (
                <a 
                  key={i}
                  href="#" 
                  className="w-12 h-12 glass rounded-full flex items-center justify-center text-white/70 hover:bg-primary hover:text-primary-foreground hover:scale-110 hover:-translate-y-1 transition-all duration-300"
                >
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-muted-foreground text-sm tracking-widest uppercase font-bold gap-6">
          <p>&copy; {new Date().getFullYear()} MACRENTING CORP.</p>
          <div className="space-x-8">
            <a href="#" className="hover:text-white transition-colors">Privacidad</a>
            <a href="#" className="hover:text-white transition-colors">Términos</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
