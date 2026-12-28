import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { TechHeader } from "@/components/TechHeader";
import { SegmentedHero } from "@/components/SegmentedHero";
import { MapHeroSection } from "@/components/map/MapHeroSection";
import { InteractiveFeatures } from "@/components/InteractiveFeatures";
import { AnimatedSection } from "@/components/AnimatedSection";
import { SportMapsFooter } from "@/components/SportMapsFooter";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { SEO } from "@/components/SEO";
import { TestimonialsSection } from "@/components/sections/Testimonials";
import { SponsorshipsSection, ReplacesSection, HomeFAQSection, RoleGridSection } from "@/components/sections/ValueProp";
import { CTAFinalSection } from "@/components/sections/CTA";
import { BlackFridayPromo } from "@/components/promo/BlackFriday";

export default function Index() {
  const mapRef = useRef<HTMLDivElement>(null);
  const featuresRef = useRef<HTMLDivElement>(null);
  const [selectedClient, setSelectedClient] = useState("escuelas");
  const location = useLocation();

  // Scroll a la sección si llegamos con hash (/#mapa, /#ecosistema)
  useEffect(() => {
    if (!location.hash) return;
    const id = location.hash.slice(1);
    const t = setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
    return () => clearTimeout(t);
  }, [location.hash, location.key]);

  const scrollToMap = () => {
    mapRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToFeatures = () => {
    featuresRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSectionClick = (sectionId: string) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SEO
        title="El sistema operativo del deporte en Colombia"
        description="Gestiona y cobra en tu academia, conéctate con familias, marcas y torneos. Pagos recurrentes, asistencia y facturación electrónica en una sola plataforma. Gratis hasta 20 alumnos, sin tarjeta."
        url="https://sportmaps.co"
        canonical="https://sportmaps.co"
        keywords="mapa deportivo colombia, academias deportivas, entrenadores personales, eventos deportivos, rutas ciclismo running, escuelas deportivas"
      />

      <TechHeader onSectionClick={handleSectionClick} />

      <main className="pt-16">
        {/* Hero Section with Roles */}
        {/* Black Friday 2026, lo primero que se ve (se oculta sola el 30-nov) */}
        <BlackFridayPromo ubicacion="home" className="!pt-6 md:!pt-8 !pb-0" />

        <SegmentedHero onScrollToMap={scrollToMap} />

        {/* Prueba primero: clientes reales con cifras fechadas, y lo que dejas de hacer a mano */}
        <AnimatedSection direction="fade" delay={0.1}>
          <TestimonialsSection />
        </AnimatedSection>

        <AnimatedSection direction="up" delay={0.1}>
          <ReplacesSection />
        </AnimatedSection>

        {/* Para quien no es escuela: el selector de roles ya no compite con el hero */}
        <RoleGridSection />

        {/* Interactive Map Section */}
        <div ref={mapRef} id="mapa">
          <MapHeroSection onScrollToFeatures={scrollToFeatures} />
        </div>

        {/* Ecosystem Features - Un Ecosistema para Todos */}
        <div ref={featuresRef} id="ecosistema">
          <AnimatedSection direction="up" delay={0.2}>
            <InteractiveFeatures
              selectedClient={selectedClient}
              setSelectedClient={setSelectedClient}
              onPricingClick={() => {
                window.location.href = '/planes';
              }}
            />
          </AnimatedSection>
        </div>



        {/* Sponsorships / Tienda */}
        <AnimatedSection direction="fade" delay={0.1}>
          <SponsorshipsSection />
        </AnimatedSection>

        {/* FAQ (con FAQPage JSON-LD) */}
        <AnimatedSection direction="fade" delay={0.1}>
          <HomeFAQSection />
        </AnimatedSection>

        {/* Final CTA: "Empieza gratis" va al registro y "Agenda una demo" abre el modal */}
        <AnimatedSection direction="up" delay={0.1}>
          <CTAFinalSection />
        </AnimatedSection>
      </main>

      <SportMapsFooter />
      <WhatsAppButton />
    </div>
  );
}
