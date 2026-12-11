import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

// Vira out/404.html no export estático. O CloudFront de produção serve esse
// arquivo com status 404 de verdade para qualquer URL inexistente (ver
// scripts/provision_prod.py, CustomErrorResponses), então aqui só cuidamos do
// texto: português e caminhos de volta por intenção, nunca redirecionar para a
// Home (isso vira soft 404).

// Sem `robots` aqui: o Next já injeta noindex em toda resposta 404, e repetir
// gerava duas meta robots na mesma página.
export const metadata: Metadata = {
  title: "Página não encontrada - Amigo Violão",
};

const CAMINHOS = [
  {
    para: "Quero que meu filho aprenda violão",
    titulo: "Curso para Crianças",
    href: "/cursos/criancas",
  },
  {
    para: "Quero começar do zero",
    titulo: "Curso para Iniciantes",
    href: "/cursos/iniciantes",
  },
  {
    para: "Quero leitura, técnica e repertório",
    titulo: "Curso de Clássico",
    href: "/cursos/classico",
  },
  {
    para: "Já toco e quero técnica flamenca",
    titulo: "Curso de Flamenco",
    href: "/cursos/flamenco",
  },
  {
    para: "Dou aulas de violão para crianças",
    titulo: "Formação de Professores (PROVIC)",
    href: "/cursos/professores",
  },
];

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="flex-1 bg-cream/40">
        <div className="mx-auto max-w-4xl px-6 py-16 sm:py-20">
          <p className="text-sm font-semibold uppercase tracking-wide text-primary-dark">
            Erro 404
          </p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-dark sm:text-4xl">
            Página não encontrada
          </h1>
          <p className="mt-4 max-w-2xl text-charcoal/80">
            O endereço que você abriu não existe ou mudou de lugar. Escolha
            abaixo o que você procura, ou volte para a{" "}
            <Link href="/" className="font-semibold text-primary-dark underline underline-offset-2">
              página inicial
            </Link>
            .
          </p>

          <h2 className="mt-12 text-lg font-bold text-charcoal">Cursos</h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {CAMINHOS.map((c) => (
              <li key={c.href}>
                <Link
                  href={c.href}
                  className="hairline flex h-full flex-col rounded-2xl bg-white px-5 py-4 shadow-soft transition-[transform,box-shadow] duration-200 ease-snappy hoverable:-translate-y-0.5 hoverable:shadow-lift"
                >
                  <span className="text-sm text-charcoal/70">{c.para}</span>
                  <span className="mt-1 font-semibold text-primary-dark">
                    {c.titulo}
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          <h2 className="mt-12 text-lg font-bold text-charcoal">
            Outros caminhos
          </h2>
          <ul className="mt-4 space-y-2 text-charcoal/80">
            <li>
              <Link href="/blog" className="font-semibold text-primary-dark underline underline-offset-2">
                Blog
              </Link>{" "}
              — artigos sobre aprender e ensinar violão.
            </li>
            <li>
              <Link href="/contato" className="font-semibold text-primary-dark underline underline-offset-2">
                Contato
              </Link>{" "}
              — se você chegou aqui por um link nosso, conte qual era.
            </li>
          </ul>
        </div>
      </main>
      <Footer />
    </>
  );
}
