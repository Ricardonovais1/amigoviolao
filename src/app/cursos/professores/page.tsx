import type { Metadata } from "next";
import PaginaProfessores, { courseJsonLd, faqJsonLd } from "@/components/sales/paginas/PaginaProfessores";

// A página inteira mora em PaginaProfessores: a oferta de quem baixa um
// material grátis (/pdf/...) usa a mesma página com outro preço. Aqui ficam só
// o que é desta rota pública: metadados e dados estruturados para o Google.

export const metadata: Metadata = {
  alternates: { canonical: "/cursos/professores" },
  title: "Formação de Professores de Violão para Crianças (PROVIC) - Amigo Violão",
  description:
    "Formação online para professores de violão para crianças, com o professor Ricardo Novais: método PROVIC, VEM, as 3 trilhas de aplicação, certificado de 45 horas e 12 meses de GuitPlay. Acesso vitalício.",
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
