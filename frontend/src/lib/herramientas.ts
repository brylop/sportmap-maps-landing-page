import data from "@/data/herramientas.json";

/** Metadatos de las calculadoras gratuitas. La misma lista alimenta el sitemap (scripts/generate-sitemap.mjs). */
export interface HerramientaMeta {
  slug: string;
  titulo: string;
  categoria: string;
  deporte: string;
  seoTitle: string;
  descripcion: string;
  intro: string;
  faq: [string, string][];
  /** Slug del post del blog que profundiza el tema. */
  blog: string | null;
}

export const HERRAMIENTAS = data as unknown as HerramientaMeta[];

export const getHerramienta = (slug: string | undefined) => HERRAMIENTAS.find((h) => h.slug === slug);

export const CATEGORIAS_HERRAMIENTAS = [...new Set(HERRAMIENTAS.map((h) => h.categoria))];
