import { Helmet } from 'react-helmet-async';
import { ChevronDown } from 'lucide-react';
import { track } from '@/lib/track';

/**
 * FAQ del home. Las respuestas salen de /que-es-sportmaps (ya revisadas) y de
 * los casos de éxito; si una cambia allá, cambiarla aquí. NO afirmar: pizarra
 * multideporte, auto-aprobación de comprobantes, apps nativas publicadas ni
 * clientes fuera de Colombia (ver la nota del 14-oct-2026).
 * Se usa <details> nativo: el texto queda en el HTML prerenderizado.
 */
const FAQS: { q: string; a: string }[] = [
  {
    q: '¿Cuánto cuesta SportMaps?',
    a: 'Hay un plan gratis hasta 20 alumnos, sin tarjeta. Los planes pagos van de $69.000 a $349.000 COP al mes según el número de alumnos. WhatsApp IA, Wompi y Mercado Pago, la integración de factura electrónica y los entrenadores ilimitados vienen en todos.',
  },
  {
    q: '¿La IA aprueba los pagos sola?',
    a: 'No. Mapi lee el comprobante (monto, fecha, cuenta de destino, duplicados) y lo deja listo para aprobar. La escuela confirma. Nada que mueva plata se hace sin tu aprobación.',
  },
  {
    q: '¿Tengo que empezar de cero con mis alumnos?',
    a: 'No. Importas tu lista de alumnos desde un archivo CSV. El Club Deportivo Besser empezó así, importando 69 atletas en septiembre de 2026.',
  },
  {
    q: '¿Puedo cobrar con Bre-B?',
    a: 'Sí. Registras tu llave Bre-B o tu QR y las familias los ven en la pantalla de pago con un botón para copiar. Pagan desde su banco o billetera, la plata llega directo a tu cuenta y la IA valida el comprobante. Lo que todavía no existe es la confirmación automática del pago sin comprobante.',
  },
  {
    q: '¿Y la factura electrónica DIAN?',
    a: 'La integración es gratis; solo pagas el paquete de facturas por volumen. Tu contador revisa el estado.',
  },
  {
    q: '¿De quién son los datos de mis deportistas?',
    a: 'De la escuela o club donde están inscritos. La historia clínica no la ve la escuela: solo si el deportista está apto para entrenar.',
  },
  {
    q: '¿Mis familias tienen que instalar algo?',
    a: 'Es una app instalable desde el navegador (PWA): la agregan a la pantalla del celular sin pasar por una tienda. Las apps nativas para iPhone y Android están en pruebas.',
  },
  {
    q: '¿Funciona fuera de Colombia?',
    a: 'Hoy operamos en Colombia: precios en pesos, pasarelas colombianas y factura electrónica DIAN. Si estás en otro país, déjanos tus datos en la lista de espera y te avisamos cuando lleguemos.',
  },
];

export function HomeFAQSection() {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  return (
    <section className="py-16 md:py-20 px-4" aria-labelledby="faq-titulo">
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
      </Helmet>
      <div className="container mx-auto max-w-3xl">
        <h2 id="faq-titulo" className="text-3xl md:text-5xl font-bold text-foreground text-center mb-10">
          Preguntas frecuentes
        </h2>
        <div className="space-y-3">
          {FAQS.map((f) => (
            <details
              key={f.q}
              className="group rounded-xl border border-sport-border bg-sport-card px-5 py-4 open:border-sport-primary/40"
              onToggle={(e) => { if ((e.currentTarget as HTMLDetailsElement).open) track('faq_open', { pregunta: f.q }); }}
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-foreground">
                {f.q}
                <ChevronDown className="w-5 h-5 shrink-0 text-sport-text-muted transition-transform group-open:rotate-180" aria-hidden />
              </summary>
              <p className="mt-3 text-sport-text-secondary leading-relaxed">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
