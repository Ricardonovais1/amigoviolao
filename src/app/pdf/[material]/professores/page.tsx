import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PaginaProfessores from "@/components/sales/paginas/PaginaProfessores";
import BlocoDownload from "@/components/material/BlocoDownload";
import { MATERIAIS, materialPorSlug } from "@/lib/materiais";

// Obrigado do PROFESSOR: o PDF no topo e, embaixo, a página da formação com o
// preço do momento — o mesmo de /cursos/professores. Sem oferta própria para
// quem baixa o PDF (decisão do Ricardo, 26/11/2026; ver a página do aluno).

export function generateStaticParams() {
  return MATERIAIS.map((m) => ({ material: m.slug }));
}

type Params = { params: Promise<{ material: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const m = materialPorSlug((await params).material);
  return {
    title: m ? `Seu PDF de ${m.titulo} - Amigo Violão` : "Amigo Violão",
    robots: { index: false, follow: false },
  };
}

export default async function ObrigadoProfessor({ params }: Params) {
  const m = materialPorSlug((await params).material);
  if (!m) notFound();
  return (
    <PaginaProfessores
      topo={
        <BlocoDownload
          material={m}
          ponte={{
            titulo: "Seus alunos vão pedir mais músicas assim.",
            texto:
              "A formação de professores traz o método Amigo Violão completo: as 3 trilhas, o material das aulas e como aplicar com as crianças.",
          }}
        />
      }
    />
  );
}
