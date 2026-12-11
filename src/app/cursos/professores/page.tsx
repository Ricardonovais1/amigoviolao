import type { Metadata } from "next";
import PaginaProfessores, { courseJsonLd, faqJsonLd } from "@/components/sales/paginas/PaginaProfessores";

// A página inteira mora em PaginaProfessores: a oferta de quem baixa um
// material grátis (/pdf/...) usa a mesma página com outro preço. Aqui ficam só
// o que é desta rota pública: metadados e dados estruturados para o Google.

export const metadata: Metadata = {
  alternates: { canonical: "/cursos/professores" },
  title: "Curso PROVIC - Professor de Violão para Crianças - Amigo Violão",
  description:
    "Seja um professor de violão mais reconhecido e valorize suas aulas, reduzindo a desmotivação e desistências. Curso PROVIC com o professor Ricardo Novais.",
};

export default function CursoParaProfessoresPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(courseJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <PaginaProfessores />
    </>
  );
}
