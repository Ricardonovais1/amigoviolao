import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FormularioMaterial from "@/components/material/FormularioMaterial";
import { MATERIAIS, materialPorSlug } from "@/lib/materiais";

// O pedido do material grátis anunciado num vídeo do canal. Fora do Google e do
// sitemap: quem chega aqui veio pelo link na descrição do vídeo.

export function generateStaticParams() {
  return MATERIAIS.map((m) => ({ material: m.slug }));
}

type Params = { params: Promise<{ material: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const m = materialPorSlug((await params).material);
  if (!m) return {};
  return {
    title: `PDF grátis: ${m.titulo} (${m.autor}) - Amigo Violão`,
    description: `Baixe grátis a tablatura e a letra de ${m.titulo}, do ${m.autor}, para tocar no violão.`,
    robots: { index: false, follow: false },
  };
}

export default async function PedidoDoMaterial({ params }: Params) {
  const m = materialPorSlug((await params).material);
  if (!m) notFound();
  return (
    <>
      <Header studentCtas={false} />
      <main className="flex-1">
        <section className="bg-cream/50">
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-12 md:grid-cols-[1.1fr_1fr] md:py-20">
            <div>
              <p className="text-sm font-extrabold uppercase tracking-wide text-primary">
                PDF grátis · {m.autor}
              </p>
              <h1 className="mt-2 text-4xl font-extrabold leading-tight text-dark md:text-5xl">
                {m.titulo}
              </h1>
              <p className="mt-3 text-lg text-charcoal/80">{m.conteudo}</p>
              <Image
                src={m.imagem.src}
                alt={m.imagem.alt}
                width={m.imagem.width}
                height={m.imagem.height}
                priority
                className="mt-8 h-auto w-full rounded-2xl shadow-lg"
              />
            </div>
            <div className="rounded-3xl bg-white p-6 shadow-xl ring-1 ring-black/5 md:p-8">
              <h2 className="text-2xl font-extrabold text-dark">
                Receba o PDF agora
              </h2>
              <p className="mt-1 mb-6 text-sm text-charcoal/75">
                Diga para onde mandar e para quem é — leva 10 segundos.
              </p>
              <FormularioMaterial slug={m.slug} />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
