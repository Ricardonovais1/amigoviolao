import Reveal from "../Reveal";

/**
 * O que os pais fazem em casa: acompanhamento por idade, rotina de prática e
 * qual violão comprar. A auditoria do Muse (11/12/2026) apontou que a página
 * de Crianças não respondia nenhuma das três perguntas, e são as que um pai
 * faz antes de comprar.
 *
 * Respostas do Ricardo em 14/12/2026:
 * - acompanhamento por idade, deixando claro que depende de cada família;
 * - prática de 10 a 15 minutos, 5 vezes por semana, como SUGESTÃO (o curso
 *   fica aberto 24h por dia, 7 dias por semana);
 * - violão 3/4 até os 11 anos, inteiro a partir dos 12, cordas de nylon.
 *
 * As mesmas respostas estão na FAQ (faqData.ts): mudou aqui, muda lá.
 */
const blocos = [
  {
    titulo: "Quanto você acompanha",
    texto: [
      "De 5 a 7 anos, o ideal é um adulto sentar junto durante a aula.",
      "De 8 a 12 anos, a maioria assiste sozinha. O adulto ajuda a entrar na plataforma e confere a prática da semana.",
      "Isso depende da dinâmica de cada família e de cada criança. Você não precisa saber tocar: o curso explica tudo para ela.",
    ],
  },
  {
    titulo: "Quanto tempo de prática",
    texto: [
      "A sugestão é de 10 a 15 minutos por dia, 5 vezes por semana: pouco tempo e muitos dias, uma rotina curta que a criança aguenta.",
      "É uma sugestão, não uma obrigação. O curso fica aberto 24 horas por dia, 7 dias por semana, e cada família encontra o seu ritmo.",
    ],
  },
  {
    titulo: "Qual violão comprar",
    texto: [
      "Até os 11 anos, violão 3/4. A partir dos 12, violão inteiro.",
      "Sempre com cordas de nylon, que são mais macias para os dedos.",
    ],
  },
];

export default function PapelDosPais() {
  return (
    <section id="pais" className="bg-cream py-16">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <h2 className="text-center text-2xl font-extrabold text-charcoal sm:text-3xl">
            O que os pais fazem em casa
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-center text-foreground/75">
            As aulas são gravadas e a criança aprende com elas. O seu papel é
            pequeno, mas faz diferença:
          </p>
        </Reveal>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {blocos.map((bloco, i) => (
            <Reveal key={bloco.titulo} delay={i * 60}>
              <div className="h-full rounded-2xl bg-white p-6 shadow-soft">
                <h3 className="text-lg font-extrabold text-primary-dark">
                  {bloco.titulo}
                </h3>
                <div className="mt-3 space-y-3 text-foreground/80">
                  {bloco.texto.map((t) => (
                    <p key={t}>{t}</p>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
