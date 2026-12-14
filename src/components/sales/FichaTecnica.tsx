import type { ReactNode } from "react";
import Reveal from "../Reveal";

export type ItemFicha = { rotulo: string; valor: ReactNode };

/**
 * Ficha técnica logo abaixo do herói: os fatos da oferta (para quem é,
 * instrutor, conteúdo, acesso, suporte, certificado, preço total e garantia)
 * em texto HTML, antes de qualquer argumento de venda.
 *
 * Existe por causa da auditoria do Muse (11/12/2026, seção 5, "Topo factual" e
 * "Ficha técnica"): pai, professor ou agente de IA precisam responder essas
 * perguntas sem rolar até a FAQ nem abrir o WhatsApp. A página monta os itens
 * com os números de src/lib/ofertas.ts; nada de preço digitado aqui.
 *
 * É uma lista de definições (<dl>), não uma tabela: cada linha é um par
 * pergunta → resposta, e assim ela é lida por leitores de tela e por robôs.
 */
export default function FichaTecnica({
  heading = "O curso em resumo",
  intro,
  itens,
}: {
  heading?: string;
  intro?: ReactNode;
  itens: ItemFicha[];
}) {
  return (
    <section id="ficha" className="bg-white py-14 md:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <Reveal>
          <h2 className="text-center text-2xl font-extrabold text-charcoal sm:text-3xl">
            {heading}
          </h2>
          {intro && (
            <p className="mx-auto mt-3 max-w-2xl text-center text-foreground/75">
              {intro}
            </p>
          )}
        </Reveal>

        <Reveal delay={60}>
          <dl className="mt-8 overflow-hidden rounded-2xl border border-charcoal/10 shadow-soft">
            {itens.map((item, i) => (
              <div
                key={item.rotulo}
                className={`grid gap-1 p-4 sm:grid-cols-[34%_1fr] sm:gap-6 sm:px-6 ${
                  i > 0 ? "border-t border-charcoal/10" : ""
                }`}
              >
                <dt className="font-semibold text-charcoal">{item.rotulo}</dt>
                <dd className="text-foreground/80">{item.valor}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
