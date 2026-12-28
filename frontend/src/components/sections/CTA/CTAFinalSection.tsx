import { useState } from 'react';
import { motion } from 'framer-motion';
import { Rocket, CalendarCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { DemoRequestModal } from '@/components/modals/DemoRequestModal';
import { APP_SIGNUP_URL } from '@/config/appUrls';
import { trackCta } from '@/lib/track';

interface CTAFinalSectionProps {
  /** Opcionales: por defecto "Empieza gratis" va al registro y la demo abre el modal. */
  onStartClick?: () => void;
  onDemoClick?: () => void;
}

export function CTAFinalSection({ onStartClick, onDemoClick }: CTAFinalSectionProps) {
  const [demoOpen, setDemoOpen] = useState(false);

  const handleStart = () => {
    trackCta('cta_final', 'registro');
    if (onStartClick) return onStartClick();
    window.location.href = APP_SIGNUP_URL;
  };
  const handleDemo = () => {
    trackCta('cta_final', 'demo');
    if (onDemoClick) return onDemoClick();
    setDemoOpen(true);
  };

  return (
    <section className="relative py-20 md:py-28 px-4 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-sport-primary/20 via-sport-accent/10 to-sport-primary/20" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(36,130,35,0.1),transparent_50%)]" />

      <div className="container mx-auto text-center relative z-10">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-sport-primary via-sport-accent to-sport-primary bg-clip-text text-transparent"
        >
          Deja de perseguir pagos
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-xl md:text-2xl text-sport-text-secondary max-w-2xl mx-auto mb-3 font-light"
        >
          Gratis hasta 20 alumnos, sin tarjeta. Mapi lee los comprobantes; tú solo apruebas.
        </motion.p>
        <p className="text-sm text-sport-text-muted mb-10">
          ¿Prefieres que te lo mostremos? Agenda una demo de 20 minutos.
        </p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Button
            onClick={handleStart}
            size="lg"
            className="text-lg px-10 py-7 bg-gradient-to-r from-sport-primary to-sport-accent hover:shadow-glow-accent text-white font-bold rounded-full group relative overflow-hidden transition-all duration-300 hover:scale-105"
          >
            <span className="relative z-10 flex items-center">
              <Rocket className="w-5 h-5 mr-2 group-hover:rotate-12 transition-transform duration-300" />
              Empieza gratis
            </span>
            <span className="relative z-10 ml-2 text-xs font-normal opacity-90">sin tarjeta</span>
            <div className="absolute inset-0 bg-gradient-to-r from-sport-accent to-sport-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </Button>
          <Button
            onClick={handleDemo}
            variant="outline"
            size="lg"
            className="text-lg px-10 py-7 border-2 border-sport-primary/50 hover:border-sport-primary hover:bg-sport-primary/10 font-semibold rounded-full transition-all duration-300 hover:scale-105"
          >
            <CalendarCheck className="w-5 h-5 mr-2" />
            Agenda una demo
          </Button>
        </motion.div>
      </div>

      <DemoRequestModal isOpen={demoOpen} onClose={() => setDemoOpen(false)} source="home-cta-final" />
    </section>
  );
}
