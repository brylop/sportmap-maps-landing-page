import { Link } from "react-router-dom";
import { SEO } from "@/components/SEO";
import { TechHeader } from "@/components/TechHeader";
import { SportMapsFooter } from "@/components/SportMapsFooter";
import { Button } from "@/components/ui/button";

const NotFound = () => (
  <div className="min-h-screen bg-background text-foreground">
    <SEO title="Página no encontrada" noindex />
    <TechHeader onSectionClick={() => {}} />
    <main className="pt-32 pb-24 container mx-auto px-4 text-center max-w-xl">
      <p className="text-6xl font-bold text-sport-primary mb-4">404</p>
      <h1 className="text-2xl md:text-3xl font-bold mb-3">No encontramos esa página</h1>
      <p className="text-sport-text-secondary mb-8">
        Puede que el enlace esté mal escrito o que la página ya no exista.
      </p>
      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <Button asChild className="bg-sport-primary hover:bg-sport-primary/90 text-white">
          <Link to="/">Volver al inicio</Link>
        </Button>
        <Button asChild variant="outline">
          <Link to="/planes">Ver planes</Link>
        </Button>
      </div>
    </main>
    <SportMapsFooter />
  </div>
);

export default NotFound;
