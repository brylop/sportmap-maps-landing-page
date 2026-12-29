import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { ArrowRight, Calculator } from "lucide-react";
import { SEO } from "@/components/SEO";
import { TechHeader } from "@/components/TechHeader";
import { SportMapsFooter } from "@/components/SportMapsFooter";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { APP_SIGNUP_URL } from "@/config/appUrls";
import { trackCta } from "@/lib/track";
import { CATEGORIAS_HERRAMIENTAS, HERRAMIENTAS } from "@/lib/herramientas";

const SITE_URL = "https://sportmaps.co";

export default function Herramientas() {
  const itemList = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Herramientas gratis para entrenadores y escuelas deportivas",
    itemListElement: HERRAMIENTAS.map((h, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: h.titulo,
      url: `${SITE_URL}/herramientas/${h.slug}`,
    })),
  };

  return (
    <div className="min-h-screen bg-background">
      <SEO
        title="Herramientas gratis para entrenadores y escuelas deportivas"
        description="Calculadoras gratis: planificador de mesociclo y temporada, carga de entrenamiento, zonas de pulsaciones, costo de un entrenador, punto de equilibrio y más. Sin registro."
        url={`${SITE_URL}/herramientas`}
        canonical={`${SITE_URL}/herramientas`}
        keywords="calculadora mesociclo entrenamiento, planificador de temporada deportiva, calculadora costo entrenador Colombia, punto de equilibrio escuela deportiva, herramientas para entrenadores"
      />
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(itemList)}</script>
      </Helmet>
      <TechHeader onSectionClick={() => {}} activeSection="herramientas" />

      <main className="container mx-auto px-4 pt-28 pb-16 max-w-6xl">
        <header className="text-center max-w-3xl mx-auto mb-12">
          <Badge variant="outline" className="mb-4">Gratis, sin registro</Badge>
          <h1 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
            Herramientas gratis para entrenadores y escuelas deportivas
          </h1>
          <p className="text-lg text-muted-foreground">
            Planifica tus ciclos de entrenamiento, evalúa a tus deportistas y calcula los costos de tu escuela. Funcionan en el navegador y no guardan tus datos.
          </p>
        </header>

        {CATEGORIAS_HERRAMIENTAS.map((cat) => (
          <section key={cat} className="mb-12">
            <h2 className="text-2xl font-bold text-foreground mb-4">{cat}</h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {HERRAMIENTAS.filter((h) => h.categoria === cat).map((h) => (
                <Link key={h.slug} to={`/herramientas/${h.slug}`} className="group">
                  <Card className="h-full transition-shadow group-hover:shadow-lg border-border">
                    <CardContent className="p-5">
                      <Calculator className="w-5 h-5 text-sport-primary mb-3" />
                      <h3 className="font-semibold text-foreground mb-1">{h.titulo}</h3>
                      <p className="text-sm text-muted-foreground mb-3">{h.intro}</p>
                      <div className="flex items-center justify-between">
                        <Badge variant="secondary" className="text-xs">{h.deporte}</Badge>
                        <span className="text-sm text-sport-primary inline-flex items-center">
                          Usar <ArrowRight className="w-4 h-4 ml-1" />
                        </span>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </section>
        ))}

        <section className="rounded-2xl border border-sport-primary/40 bg-gradient-to-br from-sport-primary/10 to-sport-accent/10 p-8 text-center">
          <h2 className="text-2xl font-bold mb-2">¿Quieres que todo esto viva en un solo lugar?</h2>
          <p className="text-muted-foreground mb-5">
            Con SportMaps planificas por mesociclos, tomas asistencia, evalúas a tus deportistas y cobras sin perseguir pagos. Gratis hasta 20 alumnos.
          </p>
          <Button asChild size="lg" className="rounded-xl">
            <a href={APP_SIGNUP_URL} onClick={() => trackCta("herramientas_hub", "registro")}>
              Empieza gratis
            </a>
          </Button>
        </section>
      </main>

      <SportMapsFooter />
      <WhatsAppButton />
    </div>
  );
}
