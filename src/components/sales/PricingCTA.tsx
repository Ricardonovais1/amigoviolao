import Image from "next/image";
import Reveal from "../Reveal";
import Ambient from "../Ambient";
import type { CampanhaAtiva } from "@/lib/ofertas";
import Contagem from "../Contagem";

const defaultInclusions = [
  "As 3 Trilhas completas — Infantil, Iniciantes e Clássico",
  "Acesso vitalício",
  "Comunidade de alunos e suporte por WhatsApp",
  "Garantia incondicional de 30 dias",
];

/** "R$1.497,00" — mesmo formato usado em todas as páginas de venda. */
function formatBRL(value: number) {
  return `R$${value.toLocaleString("pt-BR", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

/** "R$ 340" — sem centavos, para a linha de economia. */
function formatBRLInteiro(value: number) {
  return `R$ ${value.toLocaleString("pt-BR")}`;
}

type PricingCTAProps = {
  eyebrow?: string;
  heading?: string;
  ctaText?: string;
  /** Obrigatório: vem de checkoutDaPagina() em src/lib/ofertas.ts. */
  checkoutUrl: string;
  inclusions?: string[] | null;
  /** Valor de ancoragem, exibido riscado. */
  anchorPrice?: number;
  /** Número de parcelas exibido ao lado do valor da parcela. */
  installments?: number;
  /** Valor de cada parcela. Ver a fórmula em .claude/skills/precificacao. */
  installmentPrice?: number;
  /** Preço à vista. */
  cashPrice?: number;
  trustImage?: { src: string; alt: string; width: number; height: number };
  sectionId?: string;
  /** Campanha que define o preço exibido; liga o selo com a contagem. */
  campanha?: CampanhaAtiva | null;
};

export default function PricingCTA({
  eyebrow,
  heading = "O melhor curso de violão para crianças por apenas:",
  ctaText = "SIM! QUERO INSCREVER MEU FILHO!",
  checkoutUrl,
  inclusions = defaultInclusions,
  anchorPrice = 697,
  installments = 12,
  installmentPrice = 49.54,
  cashPrice = 479,
  trustImage = {
    src: "/images/legacy/compra-segura-hotmart-1.webp",
    alt: "Compra segura via Hotmart",
    width: 350,
    height: 87,
  },
  sectionId = "comprar",
  campanha = null,
}: PricingCTAProps) {
  return (
    <section
      id={sectionId}
      className="relative isolate overflow-hidden bg-cream py-20"
    >
      <Ambient preset="light" />
      <div className="relative mx-auto max-w-2xl px-6 text-center">
        <Reveal>
          {eyebrow && (
            <p className="mb-2 font-bold text-primary">{eyebrow}</p>
          )}
          <h2 className="text-2xl font-extrabold text-charcoal sm:text-3xl">
            {heading}
          </h2>
        </Reveal>

        {inclusions && (
          <Reveal delay={40}>
            <ul className="mx-auto mt-8 max-w-md space-y-2 text-left">
              {inclusions.map((item) => (
                <li
                  key={item}
                  className="flex gap-2 text-sm text-foreground/80"
                >
                  <span className="text-green-600">✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        )}

        <Reveal delay={80} variant="scale">
          {campanha && (
            <div className="mx-auto mt-8 flex w-fit flex-col items-center rounded-2xl bg-black px-5 py-3 text-white">
              <p className="text-sm font-extrabold uppercase tracking-wide">
                {campanha.nome} ·{" "}
                <span className="text-primary-light">{campanha.desconto}</span>
              </p>
              <p className="mt-0.5 text-xs font-medium text-white/80">
                <Contagem
                  termina={campanha.termina}
                  terminaRotulo={campanha.terminaRotulo}
                />
              </p>
            </div>
          )}
          {/* Diferença calculada da própria âncora: não há como a economia
              anunciada divergir dos dois preços exibidos logo abaixo. */}
          {/* Sem desconto (âncora = à vista) não há preço riscado nem economia:
              riscar o próprio preço cobrado seria um desconto de mentira. */}
          {anchorPrice > cashPrice && (
            <>
              <p className="mt-6 inline-block rounded-full bg-primary/10 px-4 py-1.5 text-sm font-extrabold text-primary">
                🔥 Economize {formatBRLInteiro(anchorPrice - cashPrice)} hoje
              </p>
              <p className="mt-3 text-2xl text-red-500/80 line-through">
                {formatBRL(anchorPrice)}
              </p>
            </>
          )}
          <p className={anchorPrice > cashPrice ? "text-primary" : "mt-6 text-primary"}>
            <span className="text-2xl font-bold">{installments}x de </span>
            <span className="text-5xl font-extrabold">
              {formatBRL(installmentPrice)}
            </span>
          </p>
          <p className="mt-2 text-lg font-semibold text-foreground/70">
            ou {formatBRL(cashPrice)} à vista
          </p>
          {/* O total do parcelado à vista de quem compra: a parcela embute os
              juros da Hotmart, e esconder a soma é o tipo de surpresa que
              trava a compra no checkout. */}
          <p className="mt-1 text-sm text-foreground/60">
            No parcelado, {installments}x somam{" "}
            {formatBRL(Math.round(installments * installmentPrice * 100) / 100)}
          </p>
          <p className="mt-4 text-sm font-semibold uppercase tracking-wide text-foreground/60">
            Garantia incondicional de 30 dias
          </p>
        </Reveal>

        <Reveal delay={140}>
          {/* Quem chega ao checkout vê o nome do produto na Hotmart, que não é
              o nome da página: sem este aviso, parece compra errada. */}
          <p className="mx-auto mt-6 max-w-md text-xs leading-relaxed text-foreground/60">
            Na Hotmart, o seu acesso aparece como{" "}
            <strong className="font-semibold">NAVE AMIGO VIOLÃO</strong>: é o
            nome da plataforma que reúne todos os cursos do Amigo Violão.
          </p>
          <a
            href={checkoutUrl}
            className="mt-6 sheen inline-block w-full rounded-full bg-gradient-to-b from-green-600 to-green-700 px-8 py-4 text-center text-lg font-bold text-white shadow-buy transition-[transform,box-shadow] duration-200 ease-snappy hoverable:-translate-y-0.5 hoverable:shadow-buy-strong active:scale-[0.97] sm:w-auto sm:px-16"
          >
            {ctaText}
          </a>
        </Reveal>

        <Reveal delay={200}>
          <Image
            src={trustImage.src}
            alt={trustImage.alt}
            width={trustImage.width}
            height={trustImage.height}
            className="no-zoom mx-auto mt-6 h-auto w-full max-w-[280px]"
          />
        </Reveal>
      </div>
    </section>
  );
}
