import Reveal from "../Reveal";

// ═══════════════════════════════════════════════════════════════════════════
// LICENÇA DE USO DE TODO O MATERIAL EM PDF (08/12/2026)
//
// O que se vende aqui não é «PDFs para baixar» — isso o curso já tinha. É o
// DIREITO de usar o material de autor com os próprios alunos: imprimir, entregar
// e mandar às famílias, sem pagar direitos e sem a sombra de estar usando
// material dos outros.
//
// Os LIMITES da licença ficam escritos na própria seção, e não escondidos:
// uma licença sem limite dito lê-se como «posso revender», e a primeira
// conversa sobre isso seria um conflito.
// ═══════════════════════════════════════════════════════════════════════════

const PODE = [
  {
    titulo: "Imprimir quantas cópias quiser",
    texto: "Para cada aluno, cada turma, cada semestre. Sem contar folha.",
  },
  {
    titulo: "Entregar e mandar às famílias",
    texto: "Na aula, pelo WhatsApp ou por e-mail — o material vai junto com o aluno para casa.",
  },
  {
    titulo: "Usar onde você der aula",
    texto: "Aula particular, em grupo, online ou na escola onde você trabalha, com os seus alunos.",
  },
  {
    titulo: "Ensinar com tranquilidade",
    texto: "Material de autor, com licença. Sem pagar direitos e sem usar o trabalho de alguém sem permissão.",
  },
];

const MATERIAIS = [
  "Atividades imprimíveis",
  "Partituras",
  "Tablaturas",
  "Cifras facilitadas",
  "Leitura gráfica",
  "Jogos didáticos",
  "Exercícios de técnica",
  "Teoria e leitura musical",
];

export default function LicencaMateriais() {
  return (
    <section className="relative isolate overflow-hidden bg-primary-soft py-20">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 lg:grid-cols-[1.1fr_1fr]">
        <Reveal>
          <span className="inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-extrabold uppercase tracking-wide text-primary-dark">
            Só para quem faz a Formação
          </span>
          <h2 className="mt-4 text-balance text-2xl font-extrabold leading-tight tracking-tight text-charcoal sm:text-3xl">
            Todos os PDFs do Amigo Violão,
            <span className="block text-primary-dark">licenciados para você usar com os seus alunos.</span>
          </h2>
          <p className="mt-4 text-foreground/75">
            A maioria dos professores monta a aula com folhas copiadas da internet,
            sem saber de onde vieram. Você entra na sala com o material que o Ricardo
            usa com os alunos dele há 20 anos, testado com centenas de crianças — e
            com o direito de usá-lo.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {PODE.map((item, i) => (
              <Reveal key={item.titulo} delay={i * 60}>
                <div className="hairline h-full rounded-2xl bg-white p-5 shadow-soft">
                  <p className="flex gap-2 font-bold text-charcoal">
                    <span className="text-green-600" aria-hidden="true">✓</span>
                    {item.titulo}
                  </p>
                  <p className="mt-1 pl-6 text-sm text-foreground/70">{item.texto}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <p className="mt-6 text-xs text-foreground/60">
            Cada PDF que você baixa vem identificado com os seus dados de aluno: é
            a sua licença. Ela é pessoal e vale para as suas aulas — não inclui
            revender o material, publicá-lo na internet nem repassá-lo a outros
            professores.
          </p>
        </Reveal>

        {/* O «documento»: uma licença desenhada, para o leitor ver que é um
            direito que ele recebe, e não mais uma pasta de arquivos. */}
        <Reveal variant="scale" delay={100}>
          <div className="relative mx-auto max-w-md">
            <div
              className="absolute inset-0 translate-x-3 translate-y-3 rotate-2 rounded-2xl bg-white/70 shadow-soft"
              aria-hidden="true"
            />
            <div className="relative rounded-2xl border border-primary/15 bg-white p-8 shadow-panel">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-foreground/50">
                    Licença de uso
                  </p>
                  <p className="mt-1 text-xl font-extrabold text-charcoal">
                    Material didático Amigo Violão
                  </p>
                </div>
                <div
                  className="flex h-20 w-20 shrink-0 rotate-[-8deg] items-center justify-center rounded-full border-2 border-dashed border-primary/50 text-center text-[0.55rem] font-extrabold uppercase leading-tight tracking-wide text-primary-dark"
                  aria-hidden="true"
                >
                  Professor
                  <br />
                  Amigo
                  <br />
                  Violão
                </div>
              </div>

              <dl className="mt-6 space-y-3 border-y border-cream py-5 text-sm">
                <div className="flex justify-between gap-4">
                  <dt className="text-foreground/60">Licenciado a</dt>
                  <dd className="font-bold text-charcoal">Você, aluno da Formação</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-foreground/60">Abrange</dt>
                  <dd className="text-right font-bold text-charcoal">Todo o material em PDF</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-foreground/60">Uso</dt>
                  <dd className="text-right font-bold text-charcoal">Com os seus alunos</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-foreground/60">Identificação</dt>
                  <dd className="text-right font-bold text-charcoal">Seus dados em cada PDF</dd>
                </div>
              </dl>

              <ul className="mt-5 flex flex-wrap gap-2" role="list">
                {MATERIAIS.map((m) => (
                  <li
                    key={m}
                    className="rounded-full bg-primary-soft px-3 py-1 text-xs font-semibold text-charcoal"
                  >
                    {m}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
