import { Link, useParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { ArrowLeft, BookOpen } from "lucide-react";
import { SEO } from "@/components/SEO";
import { TechHeader } from "@/components/TechHeader";
import { SportMapsFooter } from "@/components/SportMapsFooter";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { BlogCalculator } from "@/components/blog/BlogCalculator";
import { HERRAMIENTAS, getHerramienta } from "@/lib/herramientas";
import NotFound from "./NotFound";

const SITE_URL = "https://sportmaps.co";

export default function Herramienta() {
  const { slug } = useParams<{ slug: string }>();
  const h = getHerramienta(slug);
  if (!h) return <NotFound />;

  const url = `${SITE_URL}/herramientas/${h.slug}`;
  const relacionadas = HERRAMIENTAS.filter((x) => x.categoria === h.categoria && x.slug !== h.slug).slice(0, 3);
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      name: h.titulo,
      description: h.descripcion,
      url,
      applicationCategory: "SportsApplication",
      operatingSystem: "Web",
      inLanguage: "es-CO",
      offers: { "@type": "Offer", price: "0", priceCurrency: "COP" },
      publisher: { "@type": "Organization", name: "SportMaps", url: SITE_URL },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: h.faq.map(([q, a]) => ({
        "@type": "Question",
        name: q,
        acceptedAnswer: { "@type": "Answer", text: a },
      })),
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <SEO title={h.seoTitle} description={h.descripcion} url={url} canonical={url} keywords={`${h.titulo.toLowerCase()}, calculadora gratis, ${h.deporte.toLowerCase()}`} />
      <Helmet>
        {jsonLd.map((o, i) => (
          <script key={i} type="application/ld+json">{JSON.stringify(o)}</script>
        ))}
      </Helmet>
      <TechHeader onSectionClick={() => {}} activeSection="herramientas" />

      <main className="container mx-auto px-4 pt-28 pb-16 max-w-4xl">
        <Link to="/herramientas" className="inline-flex items-center text-sm text-muted-foreground hover:text-sport-primary mb-4">
          <ArrowLeft className="w-4 h-4 mr-1" /> Todas las herramientas
        </Link>
        <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-3">{h.seoTitle}</h1>
        <p className="text-lg text-muted-foreground">{h.intro}</p>

        <BlogCalculator kind={h.slug} standalone />

        {h.blog && (
          <Link to={`/blog/${h.blog}`} className="flex items-center gap-2 text-sport-primary hover:underline mb-10">
            <BookOpen className="w-4 h-4" /> Lee la guía completa en el blog
          </Link>
        )}

        <section className="mb-10">
          <h2 className="text-2xl font-bold text-foreground mb-4">Preguntas frecuentes</h2>
          <div className="space-y-3">
            {h.faq.map(([q, a]) => (
              <details key={q} className="rounded-xl border border-border p-4">
                <summary className="font-medium text-foreground cursor-pointer">{q}</summary>
                <p className="text-muted-foreground mt-2 leading-relaxed">{a}</p>
              </details>
            ))}
          </div>
        </section>

        {relacionadas.length > 0 && (
          <section>
            <h2 className="text-xl font-bold text-foreground mb-3">Otras herramientas</h2>
            <ul className="grid gap-2 sm:grid-cols-3">
              {relacionadas.map((r) => (
                <li key={r.slug}>
                  <Link to={`/herramientas/${r.slug}`} className="block rounded-xl border border-border p-3 text-sm hover:border-sport-primary">
                    {r.titulo}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </main>

      <SportMapsFooter />
      <WhatsAppButton />
    </div>
  );
}
