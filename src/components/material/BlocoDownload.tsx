import type { Material } from "@/lib/materiais";

/**
 * O topo da página de obrigado: o PDF primeiro (foi o que a pessoa pediu), e a
 * ponte para o curso logo abaixo, no tom de cada público.
 */
export default function BlocoDownload({
  material,
  ponte,
}: {
  material: Material;
  /** A frase que leva do PDF ao curso (aluno e professor leem coisas diferentes). */
  ponte: { titulo: string; texto: string };
}) {
  return (
    <section className="border-b border-black/5 bg-cream/60">
      <div className="mx-auto max-w-3xl px-6 py-12 text-center">
        <p className="text-sm font-extrabold uppercase tracking-wide text-teal-text">
          ✓ Pronto!
        </p>
        <h1 className="mt-2 text-3xl font-extrabold text-dark md:text-4xl">
          Seu PDF de {material.titulo} está aqui
        </h1>
        <a
          href={material.pdf}
          download
          className="sheen mt-6 inline-flex items-center gap-3 rounded-full bg-primary px-8 py-4 text-lg font-extrabold text-white shadow-buy transition-[transform,box-shadow,background-color] duration-200 ease-snappy hoverable:-translate-y-0.5 hoverable:bg-primary-dark active:scale-[0.97]"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden>
            <path d="M12 3v12m0 0l-5-5m5 5l5-5M4 19h16" stroke="currentColor" strokeWidth="2.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Baixar o PDF
        </a>
        <p className="mt-3 text-sm text-charcoal/70">
          Também mandei para o seu e-mail. Se não chegar em alguns minutos, olhe
          a caixa de spam ou de promoções.
        </p>

        <div className="mx-auto mt-10 max-w-2xl rounded-2xl bg-white p-6 text-left shadow-md ring-1 ring-black/5">
          <p className="text-lg font-extrabold text-dark">{ponte.titulo}</p>
          <p className="mt-2 text-charcoal/80">{ponte.texto}</p>
          <a
            href="#comprar"
            className="mt-4 inline-block font-bold text-primary underline underline-offset-4"
          >
            Conhecer o curso ↓
          </a>
        </div>
      </div>
    </section>
  );
}
