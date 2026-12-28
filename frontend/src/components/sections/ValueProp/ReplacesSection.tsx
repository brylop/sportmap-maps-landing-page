import { ArrowRight, X, Check } from 'lucide-react';

/**
 * "Lo que reemplazas": cada fila es algo que la escuela hace hoy a mano y lo
 * que pasa con SportMaps. Solo afirmaciones que el sitio ya sostiene en
 * /que-es-sportmaps y en los casos de éxito. La IA prepara, la escuela decide.
 */
const ROWS: { antes: string; ahora: string }[] = [
  {
    antes: 'Revisar cada comprobante que llega por WhatsApp',
    ahora: 'Mapi lee monto, referencia y duplicados, y te lo deja listo para aprobar',
  },
  {
    antes: 'Alumnos y pagos en un Excel',
    ahora: 'Cada deportista con su ficha, su estado de pago y su asistencia',
  },
  {
    antes: 'Cobrar por transferencia y cuadrar a mano',
    ahora: 'Wompi, Mercado Pago, Bre-B y Nequi en una sola pantalla de pago',
  },
  {
    antes: 'Facturar aparte, en otro programa',
    ahora: 'Integración de factura electrónica DIAN incluida; tu contador revisa',
  },
  {
    antes: 'Recordarle el pago a cada familia',
    ahora: 'Mapi y los correos automáticos de cobro lo hacen por ti',
  },
];

export function ReplacesSection() {
  return (
    <section className="py-16 md:py-20 px-4" aria-labelledby="reemplazas-titulo">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-10">
          <h2 id="reemplazas-titulo" className="text-3xl md:text-5xl font-bold text-foreground mb-3">
            Lo que dejas de hacer a mano
          </h2>
          <p className="text-lg text-sport-text-secondary">
            Empezamos por el cobro, que es lo que más tiempo se come en una escuela.
          </p>
        </div>

        <div className="rounded-2xl border border-sport-border bg-sport-card overflow-hidden">
          <div className="hidden md:grid grid-cols-[1fr_auto_1fr] gap-4 px-6 py-3 text-xs font-bold uppercase tracking-wider text-sport-text-muted border-b border-sport-border">
            <span>Hoy</span>
            <span />
            <span>Con SportMaps</span>
          </div>
          <ul className="divide-y divide-sport-border">
            {ROWS.map((r) => (
              <li key={r.antes} className="grid md:grid-cols-[1fr_auto_1fr] gap-2 md:gap-4 items-center px-6 py-4">
                <span className="flex items-start gap-2 text-sport-text-secondary">
                  <X className="w-4 h-4 mt-1 shrink-0 text-rose-500" aria-hidden />
                  {r.antes}
                </span>
                <ArrowRight className="hidden md:block w-4 h-4 text-sport-text-muted" aria-hidden />
                <span className="flex items-start gap-2 text-foreground font-medium">
                  <Check className="w-4 h-4 mt-1 shrink-0 text-sport-primary" aria-hidden />
                  {r.ahora}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
