import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion, AnimatePresence } from "framer-motion";
import { X, Loader2, CheckCircle2, AlertCircle } from "lucide-react";
import { useModal } from "@/components/ModalContext";
import { useCreateMember } from "@workspace/api-client-react";

// Form Schema
const formSchema = z.object({
  name: z.string().min(2, "El nombre debe tener al menos 2 caracteres"),
  age: z.coerce.number().min(18, "Debes ser mayor de 18 años").max(120, "Edad inválida"),
  email: z.string().email("Correo electrónico inválido"),
  phone: z.string().min(8, "Número de teléfono inválido"),
});

type FormValues = z.infer<typeof formSchema>;

export function AffiliateModal() {
  const { isAffiliateModalOpen, closeAffiliateModal } = useModal();
  
  const { mutate: createMember, isPending, isSuccess, isError, error, reset } = useCreateMember();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset: resetForm
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
  });

  // Lock body scroll when modal is open
  useEffect(() => {
    if (isAffiliateModalOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
      // Delay resetting state so close animation plays cleanly
      setTimeout(() => {
        resetForm();
        reset();
      }, 300);
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isAffiliateModalOpen, resetForm, reset]);

  const onSubmit = (data: FormValues) => {
    createMember({ data });
  };

  const getErrorMessage = (err: any) => {
    if (err?.response?.data?.message) return err.response.data.message;
    return "Ocurrió un error al procesar tu solicitud.";
  };

  return (
    <AnimatePresence>
      {isAffiliateModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeAffiliateModal}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          />

          {/* Modal Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", duration: 0.5, bounce: 0.3 }}
            className="relative w-full max-w-lg bg-card border border-white/10 rounded-3xl shadow-[0_0_50px_rgba(0,0,0,0.5)] overflow-hidden"
          >
            {/* Top decorative bar */}
            <div className="h-2 w-full bg-gradient-to-r from-primary via-accent to-primary" />
            
            <button
              onClick={closeAffiliateModal}
              className="absolute top-6 right-6 text-muted-foreground hover:text-white bg-white/5 hover:bg-white/10 p-2 rounded-full transition-colors z-10"
            >
              <X size={20} />
            </button>

            <div className="p-8 sm:p-10">
              {isSuccess ? (
                <div className="flex flex-col items-center justify-center text-center py-10 space-y-6">
                  <div className="w-24 h-24 bg-primary/20 rounded-full flex items-center justify-center">
                    <CheckCircle2 className="text-primary w-12 h-12" />
                  </div>
                  <div>
                    <h3 className="text-3xl font-black text-white mb-2">¡Afiliación Exitosa!</h3>
                    <p className="text-muted-foreground text-lg">
                      Bienvenido a la red premium de MacRenting. Nos pondremos en contacto pronto.
                    </p>
                  </div>
                  <button
                    onClick={closeAffiliateModal}
                    className="w-full bg-white/10 hover:bg-white/20 text-white font-bold py-4 rounded-xl transition-colors mt-4"
                  >
                    Cerrar
                  </button>
                </div>
              ) : (
                <>
                  <div className="mb-8">
                    <h2 className="text-3xl font-black text-white mb-2">Solicitud de Afiliación</h2>
                    <p className="text-muted-foreground">Completa tus datos para activar tu membresía.</p>
                    <div className="inline-flex items-center gap-2 mt-4 px-4 py-2 bg-accent/10 border border-accent/20 rounded-lg">
                      <span className="text-accent font-bold">Costo actual:</span>
                      <span className="text-white font-black line-through opacity-50 mr-1">$299</span>
                      <span className="text-accent font-black">$0 (Gratis)</span>
                    </div>
                  </div>

                  {isError && (
                    <div className="mb-6 p-4 bg-destructive/10 border border-destructive/20 rounded-xl flex items-start gap-3">
                      <AlertCircle className="text-destructive shrink-0 mt-0.5" size={20} />
                      <p className="text-destructive-foreground text-sm font-medium">
                        {getErrorMessage(error)}
                      </p>
                    </div>
                  )}

                  <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                    <div>
                      <label className="block text-sm font-semibold text-white/80 mb-2">Nombre Completo</label>
                      <input
                        {...register("name")}
                        className="w-full bg-input border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder:text-white/30 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                        placeholder="Ing. Juan Pérez"
                      />
                      {errors.name && <p className="text-destructive text-sm mt-1.5 font-medium">{errors.name.message}</p>}
                    </div>

                    <div className="grid grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-semibold text-white/80 mb-2">Edad</label>
                        <input
                          type="number"
                          {...register("age")}
                          className="w-full bg-input border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder:text-white/30 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                          placeholder="35"
                        />
                        {errors.age && <p className="text-destructive text-sm mt-1.5 font-medium">{errors.age.message}</p>}
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-white/80 mb-2">Celular</label>
                        <input
                          {...register("phone")}
                          className="w-full bg-input border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder:text-white/30 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                          placeholder="+1 234 567 890"
                        />
                        {errors.phone && <p className="text-destructive text-sm mt-1.5 font-medium">{errors.phone.message}</p>}
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-white/80 mb-2">Correo Electrónico</label>
                      <input
                        type="email"
                        {...register("email")}
                        className="w-full bg-input border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder:text-white/30 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                        placeholder="juan@empresa.com"
                      />
                      {errors.email && <p className="text-destructive text-sm mt-1.5 font-medium">{errors.email.message}</p>}
                    </div>

                    <button
                      type="submit"
                      disabled={isPending}
                      className="w-full bg-primary hover:bg-[#00b8e6] text-primary-foreground font-black text-lg py-4 rounded-xl mt-4 flex items-center justify-center transition-colors disabled:opacity-70 disabled:cursor-not-allowed shadow-[0_0_20px_rgba(0,212,255,0.2)]"
                    >
                      {isPending ? (
                        <>
                          <Loader2 className="animate-spin mr-2" size={24} />
                          Procesando...
                        </>
                      ) : (
                        "REGISTRARME AHORA"
                      )}
                    </button>
                    <p className="text-center text-xs text-white/40 mt-4">
                      Al registrarte, aceptas nuestros términos de servicio y política de privacidad.
                    </p>
                  </form>
                </>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
