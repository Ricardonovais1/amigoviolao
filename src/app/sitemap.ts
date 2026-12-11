import type { MetadataRoute } from "next";
import { getAllPosts, getAllCategories, getPostsByCategory } from "@/lib/blog";
import { getAllProfessores } from "@/lib/professores";
import { postPath, categoryPath } from "@/lib/routes";

// Sitemap nativo do Next (funciona com output: "export" -> vira out/sitemap.xml
// no build). Substitui o next-sitemap, cuja versao 4.2.3 nao le os manifests do
// Next 16 e gerava um <sitemapindex> vazio.

// Necessario com output: "export" — sem isso o Next trata a rota como dinamica
// (por causa da leitura de process.env) e o build falha.
export const dynamic = "force-static";

const SITE = process.env.SITE_URL || "https://amigoviolao.com";

const url = (path: string) => `${SITE}${path === "/" ? "" : path}`;

// Paginas sem fonte de dados — listadas a mao. Ao criar uma pagina nova de
// topo, acrescente aqui. So entra o que e indexavel: pagina com noindex
// (/quizzes, /quiz/*, /pdf/*, /ferramentas/*) no sitemap e sinal contraditorio
// para o Google, e a auditoria de 11/12/2026 apontou exatamente isso.
const STATIC_PATHS: Array<[path: string, priority: number]> = [
  ["/", 1.0],
  ["/blog", 0.9],
  ["/cursos/criancas", 0.9],
  ["/cursos/iniciantes", 0.9],
  ["/cursos/professores", 0.9],
  ["/cursos/classico", 0.9],
  ["/cursos/flamenco", 0.9],
  ["/professores", 0.7],
  ["/sobre", 0.7],
  ["/contato", 0.5],
  ["/links", 0.3],
  ["/politica-de-privacidade", 0.2],
  ["/politicas-de-cancelamento", 0.2],
  ["/termos-de-servicos", 0.2],
];

function latest(posts: Array<{ date?: string; modified?: string }>) {
  const times = posts
    .map((p) => Date.parse(p.modified || p.date || ""))
    .filter((t) => !Number.isNaN(t));
  return times.length ? new Date(Math.max(...times)) : undefined;
}

export default function sitemap(): MetadataRoute.Sitemap {

  // Sem lastModified nas paginas fixas: "now" a cada build dizia ao Google que
  // tudo mudou a cada deploy, e lastmod falso faz o Google ignorar o campo no
  // site inteiro. Melhor nao declarar do que declarar errado.
  const staticEntries = STATIC_PATHS.map(([path, priority]) => ({
    url: url(path),
    changeFrequency: "weekly" as const,
    priority,
  }));

  // Posts na raiz (/<slug>) — mesmos slugs do WordPress antigo.
  const posts = getAllPosts().map((post) => ({
    url: url(postPath(post.slug)),
    lastModified: latest([post]),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  // A categoria muda quando muda o post mais recente dela.
  const categories = getAllCategories().map((cat) => ({
    url: url(categoryPath(cat.slug)),
    lastModified: latest(getPostsByCategory(cat.slug)),
    changeFrequency: "weekly" as const,
    priority: 0.4,
  }));

  const professores = getAllProfessores().map((professor) => ({
    url: url(`/professores/${professor.slug}`),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...staticEntries, ...posts, ...categories, ...professores];
}
