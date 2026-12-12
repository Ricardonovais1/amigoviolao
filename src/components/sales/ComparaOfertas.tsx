import Link from "next/link";
import type { ReactNode } from "react";
import Reveal from "../Reveal";
import { WHATSAPP_GREETING_UPGRADE, whatsappUrl } from "@/lib/links";
import {
  GUITPLAY_NA_FORMACAO,
  TRILHAS,
  bonusDaPagina,
  formatarBRL,
  precoDoSku,
  valorDoUpgrade,
  type SkuId,
} from "@/lib/ofertas";

/**
 * Estudantes × Formação de Professores, numa tabela HTML de verdade.
 *
 * Existe porque as cinco páginas vendem, na prática, duas ofertas, e quem
 * compara (gente ou agente de IA) precisava inferir isso do meio da página
 * (auditoria do Muse, 11/12/2026, S72-06). Nenhum número aqui é digitado à
 * mão: preço, parcela, total, upgrade, cursos e bônus saem de ofertas.ts, a
 * mesma fonte do bloco de preço logo abaixo.
 *
 * `atual` diz em que página a tabela está: aquela coluna ganha destaque e o
 * botão dela leva ao bloco de preço da própria página (#comprar). Sem `atual`
 * (na home), os dois botões levam às páginas de cada oferta.
 */

const PORTAS = [
  { rotulo: "Crianças", href: "/cursos/criancas" },
  { rotulo: "Iniciantes", href: "/cursos/iniciantes" },
  { rotulo: "Clássico", href: "/cursos/classico" },
  { rotulo: "Flamenco", href: "/cursos/flamenco" },
];

const TOTAL_CURSOS = TRILHAS.reduce((soma, t) => soma + t.cursos.length, 0);
const NOMES_TRILHAS = TRILHAS.map((t) => t.nome.replace("Trilha ", ""));
const TRILHAS_POR_EXTENSO = `${NOMES_TRILHAS.slice(0, -1).join(", ")} e ${NOMES_TRILHAS.at(-1)}`;

function Sim({ children }: { children?: ReactNode }) {
  return (
    <span className="inline-flex items-start gap-1.5">
      <span aria-hidden="true" className="font-bold text-green-700">
        ✓
      </span>
      <span>{children ?? "Incluído"}</span>
    </span>
  );
}

function Nao({ children }: { children?: ReactNode }) {
  return (
    <span className="inline-flex items-start gap-1.5 text-foreground/55">
      <span aria-hidden="true">—</span>
      <span>{children ?? "Não incluído"}</span>
    </span>
  );
}

type Linha = {
  rotulo: string;
  estudantes: ReactNode;
  professores: ReactNode;
};

/** Linha cujo conteúdo vale igual para as duas ofertas (uma célula só). */
type LinhaComum = { rotulo: string; ambas: ReactNode };

export default function ComparaOfertas({
  atual,
  heading = "Estudantes ou Formação de Professores?",
  subheading,
}: {
  atual?: SkuId;
  heading?: string;
  subheading?: string;
}) {
  const est = precoDoSku("estudantes");
  const prof = precoDoSku("professores");
  const nBonusEst = bonusDaPagina("criancas").length;
  const nBonusProf = bonusDaPagina("professores").length;
  const total = (p: typeof est) =>
    formatarBRL(Math.round(p.parcelas * p.parcela * 100) / 100);

  const linhas: (Linha | LinhaComum)[] = [
    {
      rotulo: "Para quem é",
      estudantes:
        "Quem quer aprender a tocar: crianças de 5 a 12 anos, iniciantes e quem busca o clássico",
      professores: "Quem dá ou quer dar aulas de violão, sobretudo para crianças",
    },
    {
      rotulo: "Por onde entrar",
      estudantes: (
        <span>
          {PORTAS.map((p, i) => (
            <span key={p.href}>
              <Link
                href={p.href}
                className="font-semibold text-primary-dark underline decoration-primary-dark/30 underline-offset-2 hoverable:decoration-primary-dark"
              >
                {p.rotulo}
              </Link>
              {i < PORTAS.length - 2 ? ", " : i === PORTAS.length - 2 ? " ou " : ""}
            </span>
          ))}
          <span className="block text-foreground/60">
            Mesmo produto pelas quatro páginas.
          </span>
        </span>
      ),
      professores: (
        <Link
          href="/cursos/professores"
          className="font-semibold text-primary-dark underline decoration-primary-dark/30 underline-offset-2 hoverable:decoration-primary-dark"
        >
          Professores
        </Link>
      ),
    },
    {
      rotulo: `As 3 trilhas: ${TRILHAS_POR_EXTENSO}`,
      estudantes: <Sim>{TOTAL_CURSOS} cursos</Sim>,
      professores: <Sim>{TOTAL_CURSOS} cursos</Sim>,
    },
    {
      rotulo: "Formação para ensinar: PROVIC e VEM",
      estudantes: <Nao />,
      professores: <Sim />,
    },
    {
      rotulo: "Certificado",
      estudantes: <Nao>Não há</Nao>,
      professores: <Sim>45 horas, após as avaliações</Sim>,
    },
    {
      rotulo: `GuitPlay, plano ${GUITPLAY_NA_FORMACAO.plano}`,
      estudantes: <Nao />,
      professores: <Sim>{GUITPLAY_NA_FORMACAO.meses} meses inclusos</Sim>,
    },
    {
      rotulo: "Licença dos PDFs para dar aula",
      estudantes: <Nao />,
      professores: <Sim />,
    },
    {
      rotulo: "Bônus",
      estudantes: `${nBonusEst} bônus de estudo`,
      professores: `${nBonusProf} bônus de carreira`,
    },
    {
      rotulo: "Acesso",
      ambas: "Vitalício, pela Hotmart, no navegador ou no app",
    },
    {
      rotulo: "Suporte",
      ambas: "Comunidade de alunos e WhatsApp",
    },
    {
      rotulo: "À vista",
      estudantes: <strong className="text-base">{formatarBRL(est.aVista)}</strong>,
      professores: <strong className="text-base">{formatarBRL(prof.aVista)}</strong>,
    },
    {
      rotulo: "Parcelado",
      estudantes: `${est.parcelas}x de ${formatarBRL(est.parcela)} (total ${total(est)})`,
      professores: `${prof.parcelas}x de ${formatarBRL(prof.parcela)} (total ${total(prof)})`,
    },
    {
      rotulo: "Garantia",
      ambas: "30 dias, incondicional, pedida pela própria Hotmart",
    },
  ];

  const destaque = (sku: SkuId) =>
    atual === sku ? "bg-primary-soft" : "";

  const botao = (sku: SkuId) => {
    const base =
      "inline-block w-full rounded-full px-3 py-3 text-center text-xs font-bold sm:px-4 sm:text-sm transition-[transform,box-shadow,background-color] duration-200 ease-snappy active:scale-[0.97]";
    const forte = `${base} bg-gradient-to-b from-green-600 to-green-700 text-white shadow-buy hoverable:-translate-y-0.5`;
    const leve = `${base} border border-charcoal/20 bg-white text-charcoal hoverable:border-charcoal/50`;
    if (atual === sku) {
      const preco = sku === "estudantes" ? est.aVista : prof.aVista;
      const nome = sku === "estudantes" ? "Comprar Estudantes" : "Entrar na Formação";
      return (
        <a href="#comprar" className={forte}>
          {nome}
          <span className="hidden sm:inline"> · {formatarBRL(preco)} à vista</span>
        </a>
      );
    }
    if (sku === "professores") {
      return (
        <Link href="/cursos/professores" className={leve}>
          Ver a Formação
        </Link>
      );
    }
    return (
      <Link href={atual ? "/#cursos" : "#cursos"} className={leve}>
        Ver Estudantes
      </Link>
    );
  };

  return (
    <section id="comparar" className="bg-white py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <Reveal>
          <h2 className="text-center text-2xl font-extrabold text-charcoal sm:text-3xl">
            {heading}
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-center text-foreground/70">
            {subheading ??
              "O Amigo Violão vende duas ofertas. A Formação de Professores tem tudo o que Estudantes tem, mais a formação para ensinar."}
          </p>
        </Reveal>

        <Reveal delay={60}>
          <div className="mt-10 overflow-hidden rounded-2xl border border-charcoal/10 shadow-soft">
            <table className="w-full table-fixed border-collapse text-left text-[13px] leading-snug sm:text-sm">
              <caption className="sr-only">
                Comparação entre a oferta Estudantes e a Formação de
                Professores: conteúdo, certificado, acesso, suporte, preço e
                garantia
              </caption>
              <colgroup>
                <col className="w-[27%] sm:w-[28%]" />
                <col />
                <col />
              </colgroup>
              <thead>
                <tr className="bg-charcoal text-white">
                  <td className="p-2.5 sm:p-4" />
                  {(["estudantes", "professores"] as const).map((sku) => (
                    <th
                      key={sku}
                      scope="col"
                      className="p-2.5 align-bottom text-sm font-extrabold sm:p-4 sm:text-base"
                    >
                      {atual === sku && (
                        <span className="mb-1 block text-[11px] font-bold uppercase tracking-wide text-primary-light">
                          Esta página
                        </span>
                      )}
                      {sku === "estudantes" ? "Estudantes" : "Formação de Professores"}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {linhas.map((linha) => (
                  <tr
                    key={linha.rotulo}
                    className="border-t border-charcoal/10 align-top"
                  >
                    <th
                      scope="row"
                      className="bg-mist p-2.5 font-semibold text-charcoal sm:p-4"
                    >
                      {linha.rotulo}
                    </th>
                    {"ambas" in linha ? (
                      <td colSpan={2} className="p-2.5 text-center text-foreground/80 sm:p-4">
                        {linha.ambas}
                        <span className="block text-xs text-foreground/55">
                          igual nas duas
                        </span>
                      </td>
                    ) : (
                      <>
                        <td className={`p-2.5 text-foreground/80 sm:p-4 ${destaque("estudantes")}`}>
                          {linha.estudantes}
                        </td>
                        <td className={`p-2.5 text-foreground/80 sm:p-4 ${destaque("professores")}`}>
                          {linha.professores}
                        </td>
                      </>
                    )}
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="border-t border-charcoal/10">
                  <td className="bg-mist p-2.5 sm:p-4" />
                  <td className={`p-2.5 sm:p-4 ${destaque("estudantes")}`}>
                    {botao("estudantes")}
                  </td>
                  <td className={`p-2.5 sm:p-4 ${destaque("professores")}`}>
                    {botao("professores")}
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <p className="mx-auto mt-6 max-w-2xl text-center text-sm text-foreground/70">
            Já é aluno de Estudantes e quer ensinar? Você passa para a Formação
            pagando só a diferença, {formatarBRL(valorDoUpgrade())}, pelo{" "}
            <a
              href={whatsappUrl(WHATSAPP_GREETING_UPGRADE)}
              className="font-semibold text-primary-dark underline decoration-primary-dark/30 underline-offset-2 hoverable:decoration-primary-dark"
            >
              WhatsApp
            </a>
            . Na Hotmart, as duas aparecem como NAVE AMIGO VIOLÃO, o nome da
            plataforma que reúne os cursos.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
