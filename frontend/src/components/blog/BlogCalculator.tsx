import { useRef } from "react";
import { Calculator, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { APP_SIGNUP_URL } from "@/config/appUrls";
import { track } from "@/lib/track";
import { getHerramienta } from "@/lib/herramientas";
import { TOOL_WIDGETS } from "./toolsRegistry";

/**
 * Marco de una calculadora gratuita: sirve dentro de un post del blog
 * (`{ type: "calculator", kind }`) y en su página propia /herramientas/:slug.
 * Todo corre en el navegador; no se guarda ni se envía ningún dato.
 */
export function BlogCalculator({ kind, standalone = false }: { kind: string; standalone?: boolean }) {
  const used = useRef(false);
  const meta = getHerramienta(kind);
  const Widget = TOOL_WIDGETS[kind];
  if (!meta || !Widget) return null;

  return (
    <section
      aria-label={meta.titulo}
      className={`${standalone ? "my-6" : "my-10"} rounded-2xl border border-sport-primary/30 bg-card p-5 md:p-7`}
      onChange={() => {
        if (!used.current) {
          used.current = true;
          track("calculator_use", { kind, origen: standalone ? "herramientas" : "blog" });
        }
      }}
    >
      <div className="flex items-start gap-3 mb-5">
        <Calculator className="w-6 h-6 text-sport-primary shrink-0 mt-0.5" />
        <div>
          {standalone ? (
            <p className="text-lg font-bold text-foreground">{meta.titulo}</p>
          ) : (
            <h3 className="text-xl font-bold text-foreground">Calculadora: {meta.titulo.toLowerCase()}</h3>
          )}
          <p className="text-sm text-muted-foreground">Gratis, sin registro. Los datos no se guardan.</p>
        </div>
      </div>
      <Widget />
      <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-border pt-4">
        {!standalone ? (
          <Link to="/herramientas" className="text-sm text-sport-primary hover:underline">
            Ver todas las herramientas gratis
          </Link>
        ) : (
          <span className="text-sm text-muted-foreground">El cálculo ocurre en tu navegador.</span>
        )}
        <Button asChild size="sm" variant="outline" className="rounded-lg">
          <a href={APP_SIGNUP_URL} onClick={() => track("cta_click", { ubicacion: `calculadora_${kind}`, accion: "registro" })}>
            Cobra y controla tu escuela gratis
            <ArrowRight className="w-4 h-4 ml-2" />
          </a>
        </Button>
      </div>
    </section>
  );
}
