import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PaginaCriancas from "@/components/sales/paginas/PaginaCriancas";
import BlocoDownload from "@/components/material/BlocoDownload";
import { MATERIAIS, materialPorSlug } from "@/lib/materiais";

// Obrigado do ALUNO (ou pai/mãe): o PDF no topo e, embaixo, a página do curso
// para crianças com o preço do momento — o mesmo de /cursos/criancas, com a
// campanha quando há uma. Sem oferta própria para quem baixa o PDF (decisão do
// Ricardo, 26/11/2026): um desconto com relógio de 2 h no meio de uma campanha seria
// urgência falsa, porque o preço não mudava no fim do relógio.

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

export default async function ObrigadoAluno({ params }: Params) {
  const m = materialPorSlug((await params).material);
  if (!m) notFound();
  return (
    <PaginaCriancas
      topo={
        <BlocoDownload
          material={m}
          ponte={{
            titulo: "Gostou de tocar essa? Imagine o curso inteiro.",
            texto:
              "O curso completo de violão para crianças tem 14 cursos, jogos musicais e o app, com o mesmo jeito de ensinar desta aula.",
          }}
        />
      }
    />
  );
}
