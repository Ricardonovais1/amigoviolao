import Image from "next/image";
import Reveal from "../Reveal";
import Ambient from "../Ambient";
import {
  GUITPLAY_NA_FORMACAO as GP,
  VALOR_GUITPLAY_NA_FORMACAO,
  formatarInteiroBRL,
} from "@/lib/ofertas";

// ═══════════════════════════════════════════════════════════════════════════
// 1 ANO DE GUITPLAY DENTRO DA FORMAÇÃO (08/12/2026)
//
// UM BLOCO SÓ, de propósito. A primeira versão tinha seis seções (estúdios,
// jogos, semana, profissional…) e ocupava mais altura que todo o conteúdo do
// PROVIC: a página de venda do curso virava, no meio, a página de venda do app.
// O Ricardo pediu a versão enxuta — o GuitPlay entra como um presente da
// Formação, do tamanho das Trilhas, e quem quiser ver mais vai ao vídeo.
//
// O argumento é que o MÉTODO que a pessoa aprende no PROVIC já está pronto
// dentro do app. Só entra aqui o que o guitplay.com já promete; ficam de fora a
// agenda, a cobrança e o calendário/contrato do app (o Calendário do Professor
// já é o bônus 1 desta página, e contá-lo de novo seria vender duas vezes).
// ═══════════════════════════════════════════════════════════════════════════

const RECURSOS = [
  {
    titulo: "O método pronto",
    texto: "Repertório do Verde ao Preto, curso de leitura, teoria, histórias e audições.",
  },
  {
    titulo: "Quatro estúdios",
    texto: "Gráfico, Big TAB, Cifras e Partituras. Escreva uma vez, use com todos, imprima em PDF.",
  },
  {
    titulo: "Prática em casa",
    texto: "O aluno abre no celular só o que você mandou — sem conta, sem e-mail, sem anúncios.",
  },
  {
    titulo: "Seis jogos",
    texto: "Mão direita, leitura de TAB, ouvido, ritmo e arpejos: a repetição que a aula não tem tempo de fazer.",
  },
  {
    titulo: "Acompanhamento",
    texto: "Você vê quando ele praticou, e o radar mostra o que ainda falta propor.",
  },
  {
    titulo: "Página e propostas",
    texto: "Um endereço profissional seu e propostas de planos para mandar às famílias.",
  },
];

export default function GuitPlayIncluso() {
  const doAno = formatarInteiroBRL(VALOR_GUITPLAY_NA_FORMACAO);
  const mensal = formatarInteiroBRL(GP.mensal);

  return (
    <section
      id="guitplay"
      className="grain relative isolate overflow-hidden bg-dark py-20 text-white"
    >
      <Ambient preset="dark" />
      <div className="relative mx-auto max-w-6xl px-6">
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.1fr]">
          <Reveal>
            <span className="inline-block rounded-full bg-teal/15 px-3 py-1 text-xs font-extrabold uppercase tracking-wide text-teal">
              Incluso na Formação
            </span>
            <Image
              src="/images/guitplay/logo-guitplay-fundo-escuro.png"
              alt="GuitPlay"
              width={800}
              height={199}
              className="mt-6 h-10 w-auto sm:h-12"
            />
            <h2 className="mt-6 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">
              {GP.meses === 12 ? "1 ano" : `${GP.meses} meses`} de GuitPlay, grátis.
              <span className="mt-2 block text-teal">
                O método que você aprende, pronto para usar com os seus alunos.
              </span>
            </h2>
            <p className="mt-5 max-w-xl text-white/80">
              Quem entra na Formação leva {GP.meses} meses do plano {GP.plano} do
              GuitPlay, o app do Amigo Violão para professores de violão. O que você
              estuda no PROVIC já está lá dentro: você atribui com um toque, o aluno
              pratica em casa pelo celular e você sabe o que aconteceu entre uma aula
              e outra.
            </p>

            <div className="mt-8 max-w-md rounded-2xl border border-white/15 bg-white/5 p-5">
              <p className="text-xs font-bold uppercase tracking-wide text-white/60">
                Plano {GP.plano} · {GP.meses} meses
              </p>
              <p className="mt-2 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <span className="text-lg text-white/50 line-through">
                  {doAno} em {GP.meses} meses
                </span>
                <span className="text-2xl font-extrabold text-green-400">grátis para você</span>
              </p>
              <p className="mt-2 text-sm text-white/70">
                É o que paga quem assina o plano {GP.plano} do GuitPlay: {mensal} por
                mês. Na Formação, o ano inteiro já vem incluído.
              </p>
            </div>
          </Reveal>

          <Reveal variant="scale" delay={100}>
            <div className="relative pb-10 sm:pr-16">
              <div className="overflow-hidden rounded-xl bg-white shadow-panel ring-1 ring-white/10">
                <div className="flex gap-1.5 bg-cream/70 px-3 py-2" aria-hidden="true">
                  <i className="h-2.5 w-2.5 rounded-full bg-charcoal/25" />
                  <i className="h-2.5 w-2.5 rounded-full bg-charcoal/25" />
                  <i className="h-2.5 w-2.5 rounded-full bg-charcoal/25" />
                </div>
                <Image
                  src="/images/guitplay/hub.webp"
                  alt="A tela inicial do professor no GuitPlay: os quatro estúdios, os jogos, os alunos e as músicas."
                  width={2560}
                  height={1600}
                  className="h-auto w-full"
                />
              </div>
              <div className="absolute -bottom-2 right-0 w-[28%] max-w-[170px] overflow-hidden rounded-[1.4rem] border-[5px] border-charcoal bg-charcoal shadow-panel">
                <Image
                  src="/images/guitplay/aluno.webp"
                  alt="A tela do aluno no celular, só com as músicas e os jogos que o professor atribuiu."
                  width={780}
                  height={1560}
                  className="h-auto w-full rounded-[1rem]"
                />
              </div>
            </div>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {RECURSOS.map((r, i) => (
            <Reveal key={r.titulo} delay={i * 50}>
              <div className="h-full rounded-2xl border border-white/10 bg-white/5 p-5">
                <p className="flex gap-2 font-extrabold">
                  <span className="text-teal" aria-hidden="true">✓</span>
                  {r.titulo}
                </p>
                <p className="mt-1 pl-6 text-sm text-white/70">{r.texto}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={120}>
          <p className="mt-10 text-center text-sm text-white/70">
            Sem taxa sobre as suas aulas: a família paga direto a você. Depois do
            primeiro ano, continuar assinando é escolha sua.{" "}
            <a
              href={`${GP.url}/#video`}
              target="_blank"
              rel="noopener noreferrer"
              className="whitespace-nowrap font-bold text-teal underline decoration-teal/40 underline-offset-4 hoverable:decoration-teal"
            >
              Ver o GuitPlay por dentro (2 min) →
            </a>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
