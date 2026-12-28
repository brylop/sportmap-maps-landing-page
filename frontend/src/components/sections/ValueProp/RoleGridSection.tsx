import {
  GraduationCap,
  Dumbbell,
  Users,
  ShoppingBag,
  Building2,
  Handshake,
  Calendar,
  Trophy,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { track } from '@/lib/track';

/**
 * "¿Qué quieres hacer en SportMaps?" — antes vivía dentro del hero y le
 * quitaba foco al mensaje principal. Ahora es su propia franja, debajo de la
 * prueba, para quien no es escuela.
 */
const roles = [
  { id: 'escuelas', label: 'Crecer sin límites', icon: GraduationCap, description: 'Tu academia, imparable', path: '/escuelas', color: 'from-sport-primary to-sport-primary/80' },
  { id: 'entrenadores', label: 'Vivir del deporte', icon: Dumbbell, description: 'Más clientes, más libertad', path: '/entrenadores', color: 'from-sport-accent to-sport-accent/80' },
  { id: 'deportistas', label: 'Alcanzar tu meta', icon: Users, description: 'El coach perfecto te espera', path: '/deportistas', color: 'from-sport-info to-sport-info/80' },
  { id: 'eventos', label: 'Eventos épicos', icon: Calendar, description: 'Cero estrés, puro éxito', path: '/eventos', color: 'from-rose-500 to-rose-600' },
  { id: 'organizadores', label: 'Organizar como pro', icon: Trophy, description: 'Inscripciones, abonos y boletería', path: '/organizadores', color: 'from-violet-500 to-violet-600' },
  { id: 'marcas', label: 'Conectar con atletas', icon: Handshake, description: 'Patrocinios que funcionan', path: '/marcas', color: 'from-sport-highlight to-sport-highlight/80' },
  { id: 'proveedores', label: 'Vender más', icon: ShoppingBag, description: 'Tu catálogo, visible', path: '/proveedores', color: 'from-sport-success to-sport-success/80' },
  { id: 'federaciones', label: 'Liderar el deporte', icon: Building2, description: 'Datos que impulsan', path: '/federaciones', color: 'from-sport-warning to-sport-warning/80' },
];

export function RoleGridSection() {
  const navigate = useNavigate();

  return (
    <section className="py-12 md:py-16 px-4" aria-labelledby="roles-titulo">
      <div className="container mx-auto max-w-5xl text-center">
        <h2 id="roles-titulo" className="text-2xl md:text-4xl font-bold text-foreground mb-8">
          ¿Qué quieres hacer en SportMaps?
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
          {roles.map((role, index) => (
            <motion.button
              key={role.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              onClick={() => {
                track('role_select', { rol: role.id });
                navigate(role.path);
              }}
              className="group relative flex flex-col items-center p-5 rounded-2xl bg-sport-card border border-sport-border hover:border-sport-primary/60 hover:shadow-xl hover:shadow-sport-primary/20 transition-all duration-500 hover:-translate-y-2"
            >
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-sport-primary/5 to-sport-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className={`relative z-10 w-14 h-14 rounded-xl bg-gradient-to-br ${role.color} flex items-center justify-center mb-3 group-hover:scale-125 group-hover:rotate-6 transition-all duration-500 shadow-lg`}>
                <role.icon className="w-7 h-7 text-white" />
              </div>
              <span className="relative z-10 text-sm font-semibold text-foreground text-center leading-tight mb-1 group-hover:text-sport-primary transition-colors duration-300">
                {role.label}
              </span>
              <span className="relative z-10 text-xs text-sport-text-secondary text-center hidden md:block group-hover:text-sport-accent transition-colors duration-300 font-medium">
                {role.description}
              </span>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
