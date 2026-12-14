/**
 * Fonte única de verdade de preço e composição de oferta para o build.
 *
 * As decisões (por que a âncora é 997, por que bônus nunca é curso inteiro)
 * estão documentadas na skill `precificacao`, em `.claude/skills/precificacao/`.
 * Aquele markdown não entra no build — este arquivo é o que as páginas leem.
 * Mudou preço aqui, mudou em todas as páginas de venda.
 *
 * Regras que este arquivo existe para tornar impossíveis de quebrar:
 *  - as páginas de estudante vendem todas o MESMO produto, pelo MESMO preço,
 *    com o MESMO valor de bônus;
 *  - o desconto exibido nos dois SKUs fica na mesma faixa;
 *  - o upgrade é sempre a diferença dos preços à vista.
 */

export type SkuId = "estudantes" | "professores";

/** Cada página de venda é uma porta; todas menos uma levam ao mesmo SKU. */
export type PaginaVenda =
  | "criancas"
  | "iniciantes"
  | "classico"
  | "flamenco"
  | "professores";

/** As portas do SKU de Estudantes. */
export type PaginaEstudante = Exclude<PaginaVenda, "professores">;

export const SKU_DA_PAGINA: Record<PaginaVenda, SkuId> = {
  criancas: "estudantes",
  iniciantes: "estudantes",
  classico: "estudantes",
  flamenco: "estudantes",
  professores: "professores",
};

/** Juros que o Hotmart pratica no 12x. Quem calcula de verdade é a plataforma. */
// 1,24107 e não 1,2411: é o fator que reproduz ao centavo as parcelas que o
// Hotmart mostra (987 → 102,08; 1.497 → 154,82; 657 → 67,95; 937 → 96,91).
const FATOR_PARCELAMENTO = 1.24107;
const PARCELAS = 12;

/** Valor da parcela derivado do preço à vista — nunca digitado à mão. */
export function parcelaDe(precoAVista: number): number {
  return (
    Math.round(((precoAVista * FATOR_PARCELAMENTO) / PARCELAS) * 100) / 100
  );
}

type Preco = {
  /** Preço de tabela, exibido riscado. */
  ancora: number;
  aVista: number;
};

/**
 * Preço cheio, sem desconto, desde 02/12/2026 (decisão do Ricardo): âncora
 * igual ao à vista, então a página não mostra preço riscado nem "Economize".
 * Até 01/12 era 987 riscado → 657 (Estudantes) e 1.497 → 937 (Professores).
 */
const PRECO_PADRAO: Record<SkuId, Preco> = {
  estudantes: { ancora: 987, aVista: 987 },
  professores: { ancora: 1497, aVista: 1497 },
};

export type Promocao = {
  /** Nome exibido na faixa do site e no selo do bloco de preço. */
  nome: string;
  /** Fim da promoção, com fuso explícito (horário de Brasília). */
  termina: string;
  /** Dia do fim, como a faixa do site anuncia ("até 30/11"). */
  terminaDia: string;
  /** Rótulo legível do fim, para o HTML estático antes do JS hidratar. */
  terminaRotulo: string;
  preco: Record<SkuId, Preco>;
  /**
   * Checkout da promoção, um por página. Obrigatório: a página não pode
   * anunciar R$ 497 e mandar para uma oferta Hotmart que cobra R$ 657. Link
   * vazio desliga a promoção inteira no build (ver `promocaoVigente`).
   */
  checkout: Record<PaginaVenda, string>;
  /**
   * Bônus que só existe para quem compra durante a campanha. Entra no fim da
   * lista de bônus do SKU e sai do site junto com o preço, no rebuild depois
   * do `termina`.
   */
  bonus?: Partial<Record<SkuId, Bonus>>;
};

/**
 * Promoção ativa. `null` = preço cheio em todas as páginas.
 *
 * Ao descontar, desconte os DOIS SKUs na mesma proporção: mexer só num deles
 * estreita a diferença de R$ 280 e mata o upgrade. Piso de 30% off sobre o
 * preço à vista — Estudantes R$ 460, Professores R$ 656.
 *
 * Ligar uma promoção: preencher `nome`, `termina` (com fuso), os rótulos, o
 * preço dos dois SKUs e um checkout Hotmart por página. O fim é conferido no
 * build, então tirar o preço do ar exige um build depois de `termina`.
 */
const PROMOCAO: Promocao | null = null;

/**
 * A promoção só vale no build se ainda não terminou E tiver checkout em todas
 * as páginas. A data é conferida na hora do build: o site é estático, então só
 * um build depois do fim tira o preço do ar.
 */
function promocaoVigente(): Promocao | null {
  if (!PROMOCAO) return null;
  if (Date.now() > Date.parse(PROMOCAO.termina)) return null;
  const semCheckout = Object.entries(PROMOCAO.checkout)
    .filter(([, url]) => !url)
    .map(([pagina]) => pagina);
  if (semCheckout.length > 0) {
    console.warn(
      `[ofertas] ${PROMOCAO.nome} desligada: falta checkout em ${semCheckout.join(", ")}.`,
    );
    return null;
  }
  return PROMOCAO;
}

const PROMOCAO_VIGENTE = promocaoVigente();

/** O que a faixa do site e o selo do preço precisam saber da campanha. */
export type CampanhaAtiva = Pick<
  Promocao,
  "nome" | "termina" | "terminaDia" | "terminaRotulo"
> & {
  /** "50% OFF", calculado dos preços — nunca digitado à mão. */
  desconto: string;
};

export function campanhaAtiva(): CampanhaAtiva | null {
  if (!PROMOCAO_VIGENTE) return null;
  const { nome, termina, terminaDia, terminaRotulo, preco } = PROMOCAO_VIGENTE;
  const percentuais = Object.values(preco).map(({ ancora, aVista }) =>
    Math.round((1 - aVista / ancora) * 100),
  );
  const menor = Math.min(...percentuais);
  const maior = Math.max(...percentuais);
  // Se os SKUs não fecharem no mesmo número redondo, a faixa não pode
  // prometer o maior para todo mundo.
  const desconto = menor === maior ? `${menor}% OFF` : `até ${maior}% OFF`;
  return { nome, termina, terminaDia, terminaRotulo, desconto };
}

export function precoDoSku(sku: SkuId): {
  ancora: number;
  aVista: number;
  parcelas: number;
  parcela: number;
  descontoPercentual: number;
  campanha: CampanhaAtiva | null;
} {
  const { ancora, aVista } = (PROMOCAO_VIGENTE?.preco ?? PRECO_PADRAO)[sku];
  return {
    ancora,
    aVista,
    parcelas: PARCELAS,
    parcela: parcelaDe(aVista),
    descontoPercentual: Math.round((1 - aVista / ancora) * 1000) / 10,
    campanha: campanhaAtiva(),
  };
}

export function precoDaPagina(pagina: PaginaVenda) {
  return precoDoSku(SKU_DA_PAGINA[pagina]);
}

/** Diferença dos preços à vista. Nunca cobrar o preço cheio do SKU de destino. */
export function valorDoUpgrade(): number {
  return precoDoSku("professores").aVista - precoDoSku("estudantes").aVista;
}

/**
 * Checkout por página, não por SKU: as três portas de Estudantes apontam para
 * ofertas diferentes do mesmo produto Hotmart, cada uma nomeada pelo curso
 * carro-chefe, para o comprador reconhecer o que comprou no e-mail e no
 * recibo. Todas entregam a mesma turma.
 */
const CHECKOUT: Record<PaginaVenda, string> = {
  // Ofertas de preço cheio (R$ 987 / R$ 1.497), criadas em 02/12/2026 e
  // conferidas no Hotmart. As antigas (ku418bn6, nn1uvh6n, s4iia9gp,
  // qjvbqgvs, u486ufop) cobram 657 / 937 e não podem voltar para cá.
  criancas: "https://pay.hotmart.com/D16391337C?off=qlsysith&bid=1796231899975",
  iniciantes: "https://pay.hotmart.com/D16391337C?off=y65rnyvn",
  classico: "https://pay.hotmart.com/D16391337C?off=b7ykig1m",
  flamenco: "https://pay.hotmart.com/D16391337C?off=5wvjdf48",
  professores: "https://pay.hotmart.com/D16391337C?off=ffvkj5xg",
};

export function checkoutDaPagina(pagina: PaginaVenda): string {
  return PROMOCAO_VIGENTE?.checkout[pagina] ?? CHECKOUT[pagina];
}

/* ------------------------------------------------------------- composição */

export type Trilha = {
  id: "infantil" | "iniciantes" | "classico";
  nome: string;
  resumo: string;
  cursos: string[];
};

export const TRILHAS: Trilha[] = [
  {
    id: "infantil",
    nome: "Trilha Infantil",
    resumo:
      "A metodologia Amigo Violão® é uma das mais eficazes para as crianças, aprovada por centenas de professores no Brasil.",
    cursos: [
      "Violão para Crianças",
      "Músicas Gospel para crianças",
      "Melodias de guitarra para crianças",
      "Jogos interativos",
    ],
  },
  {
    id: "iniciantes",
    nome: "Trilha Iniciantes",
    resumo:
      "Do primeiro acorde ao primeiro repertório, com as levadas e as cifras que fazem você tocar música de verdade.",
    cursos: [
      "Violão para Iniciantes",
      "Cifras facilitadas",
      "Dicionário de Ritmos",
      "Tópicos de violão popular",
      "Universos Pentatônica",
    ],
  },
  {
    id: "classico",
    nome: "Trilha Clássico",
    resumo:
      "Leitura, teoria, técnica e repertório erudito — o caminho que a cifra não ensina.",
    cursos: [
      "Leitura musical",
      "Teoria musical",
      "Técnicas de violão",
      "Peças de violão solo",
      "Técnicas de violão flamenco",
    ],
  },
];

/* --------------------------------------------------------- conteúdo */

/**
 * Videoaulas e duração de cada curso, contadas no Hotmart Club da NAVE AMIGO
 * VIOLÃO em 14/12/2026 (soma de mediaDurationInSeconds das aulas de cada
 * trilha). "Aulas" = aulas com vídeo; páginas só com PDF ou texto ficam fora.
 * Recontar quando um curso ganhar ou perder aulas.
 */
export type Conteudo = { modulos: number; aulas: number; segundos: number };

export const CONTEUDO = {
  /** No Hotmart: 5 módulos com vídeo (0, 1, 3, 4 e 5). O site mantém os 6 nomes antigos (Ricardo, 14/12). */
  criancas: { modulos: 5, aulas: 39, segundos: 14740 },
  /** MOVI. Para o Ricardo, continuação direta do curso infantil. */
  iniciantes: { modulos: 6, aulas: 59, segundos: 15866 },
  leitura: { modulos: 19, aulas: 87, segundos: 5686 },
  teoria: { modulos: 4, aulas: 20, segundos: 4064 },
  tecnica: { modulos: 6, aulas: 19, segundos: 3221 },
  pecas: { modulos: 7, aulas: 26, segundos: 11563 },
  /** 8 módulos de técnica, mais a introdução e o final (10 no Hotmart). */
  flamenco: { modulos: 8, aulas: 57, segundos: 19870 },
  /** Módulos 0 a 9, sem os bônus. */
  provic: { modulos: 10, aulas: 82, segundos: 26498 },
  /** Com os bônus (Mais músicas com cordas soltas, Músicas de filmes, Dicionário de Batidas). */
  provicComBonus: { modulos: 14, aulas: 119, segundos: 29507 },
  vem: { modulos: 6, aulas: 33, segundos: 7458 },
} satisfies Record<string, Conteudo>;

/** Os 10 módulos do PROVIC, com os nomes do Hotmart Club (decisão do Ricardo, 14/12/2026). */
export const MODULOS_PROVIC = [
  "Preparando para começar o curso",
  "Tocar brincando (cordas soltas)",
  "Tapete mágico (usando apenas um dedo da mão esquerda)",
  "Pelo braço do violão",
  "Pelas cordas do violão",
  "Músicas de acordes",
  "Primeiros solos",
  "Jogos e brincadeiras didáticas de violão",
  "Leitura relativa passo a passo",
  "Leitura absoluta",
];

/** Soma de cursos: aulas e segundos. */
export function somaConteudo(...cs: Conteudo[]): { aulas: number; segundos: number } {
  return cs.reduce(
    (t, c) => ({ aulas: t.aulas + c.aulas, segundos: t.segundos + c.segundos }),
    { aulas: 0, segundos: 0 },
  );
}

/** 30606 → "8h30"; 3221 → "54 min". */
export function formatarDuracao(segundos: number): string {
  const min = Math.round(segundos / 60);
  const h = Math.floor(min / 60);
  const m = min % 60;
  if (h === 0) return `${m} min`;
  return `${h}h${String(m).padStart(2, "0")}`;
}

/**
 * Ordem de exibição das trilhas em cada página: o carro-chefe primeiro e, logo
 * depois, a trilha mais adjacente àquele público — quem chega pelo Clássico
 * costuma vir do popular, e quem chega pelos Iniciantes tem o Clássico como
 * próximo passo. A ordem é explícita porque essa vizinhança não sai de nenhuma
 * regra genérica.
 */
const ORDEM_DAS_TRILHAS: Record<PaginaEstudante, Trilha["id"][]> = {
  criancas: ["infantil", "iniciantes", "classico"],
  iniciantes: ["iniciantes", "classico", "infantil"],
  classico: ["classico", "iniciantes", "infantil"],
  flamenco: ["classico", "iniciantes", "infantil"],
};

/** A trilha que dá nome e promessa a cada página de estudante. */
export const TRILHA_CARRO_CHEFE: Record<PaginaEstudante, Trilha["id"]> = {
  criancas: "infantil",
  iniciantes: "iniciantes",
  classico: "classico",
  // O curso de Flamenco é um dos cinco da Trilha Clássico.
  flamenco: "classico",
};

/** Trilhas na ordem em que a página deve exibi-las: carro-chefe primeiro. */
export function trilhasDaPagina(pagina: PaginaEstudante): Trilha[] {
  return ORDEM_DAS_TRILHAS[pagina].map(
    (id) => TRILHAS.find((t) => t.id === id)!,
  );
}

/* ------------------------------------------------------------------ bônus */

export type Bonus = {
  titulo: string;
  valor: number;
  descricao: string;
};

/**
 * Bônus nunca é curso inteiro — curso inteiro sobe para a promessa principal.
 * Faixa de R$ 97 a R$ 197, sempre um recorte focado no público da página.
 */
const BONUS_COMUNS_ESTUDANTES: Bonus[] = [
  {
    titulo: "Como estudar violão sozinho sem travar",
    valor: 147,
    descricao:
      "O que fazer quando você empaca: como escolher o próximo passo sem depender de alguém dizendo o que estudar.",
  },
  {
    titulo: "Escolhendo e cuidando do seu violão",
    valor: 97,
    descricao:
      "Nylon ou aço, qual comprar, como afinar e trocar as cordas sem medo de estragar o instrumento.",
  },
];

/**
 * Os bônus específicos valem o mesmo de propósito, e por isso o valor é uma
 * constante só: o total precisa fechar igual em todas as páginas de estudante. Mesmo
 * produto e mesmo preço com valor percebido diferente é o que quebra a
 * confiança de quem abre duas abas. Mudar aqui muda em todas de uma vez.
 */
const VALOR_BONUS_ESPECIFICO = 147;

const BONUS_ESPECIFICO: Record<PaginaEstudante, Bonus> = {
  criancas: {
    titulo: "Violão para Pais — toque junto com seu filho",
    valor: VALOR_BONUS_ESPECIFICO,
    descricao:
      "As primeiras músicas em poucos acordes, para você acompanhar o estudo do seu filho mesmo sem saber música.",
  },
  iniciantes: {
    titulo: "Repertório Clássico Facilitado",
    valor: VALOR_BONUS_ESPECIFICO,
    descricao:
      "As peças eruditas que já estão ao seu alcance agora, sem esperar anos de técnica.",
  },
  classico: {
    titulo: "Da cifra à partitura",
    valor: VALOR_BONUS_ESPECIFICO,
    descricao:
      "Para quem já toca cifra e quer entrar no erudito aproveitando o que sabe, sem recomeçar do zero.",
  },
  // Mesmo recorte do Clássico: quem chega pelo Flamenco entra pela mesma
  // trilha, e bônus novo só entra aqui quando o material existir de verdade.
  flamenco: {
    titulo: "Da cifra à partitura",
    valor: VALOR_BONUS_ESPECIFICO,
    descricao:
      "Para quem já toca cifra e quer ler o material de estudo com segurança, aproveitando o que sabe, sem recomeçar do zero.",
  },
};

const BONUS_PROFESSORES: Bonus[] = [
  {
    titulo: "Calendário do Professor",
    valor: 197,
    descricao:
      "Gera o calendário do semestre ou do ano com os dias de aula e os feriados do seu aluno, garantindo suas 2 semanas de férias remuneradas. Serve também de contrato.",
  },
  {
    titulo: "Guia de Precificação e Captação de Alunos",
    valor: 147,
    descricao:
      "Quanto cobrar, como conseguir o primeiro aluno, como conduzir a aula experimental e como reajustar sem perder turma.",
  },
  {
    titulo: "Kit de Credenciamento",
    valor: 97,
    descricao:
      "Arte do cartão de visita e selo de professor credenciado Amigo Violão.",
  },
];

export function bonusDaPagina(pagina: PaginaVenda): Bonus[] {
  const daCampanha = PROMOCAO_VIGENTE?.bonus?.[SKU_DA_PAGINA[pagina]];
  const fixos =
    pagina === "professores"
      ? BONUS_PROFESSORES
      : [...BONUS_COMUNS_ESTUDANTES, BONUS_ESPECIFICO[pagina]];
  return daCampanha ? [...fixos, daCampanha] : fixos;
}

/**
 * 12 meses do GuitPlay, plano Professor, dentro da Formação (decidido em
 * 02/12/2026, na página desde 08/12/2026).
 *
 * É INCLUSÃO DO PACOTE, NÃO BÔNUS: vale mais que o teto de R$ 197 de um bônus,
 * então não entra em BONUS_PROFESSORES nem em totalDosBonus — a página mostra
 * o preço de quem assina ao lado, sem somar a nada (regra de âncora).
 *
 * O valor mostrado é o de R$ 27 por mês, o preço que o guitplay.com cobra
 * HOJE de quem assina o plano Professor (`amigo-violao-app/apps/site/dados/
 * planos.ts`, campo `centavos`). Decisão do Ricardo em 08/12/2026: o preço de
 * tabela (R$ 59 / R$ 590, campo `depois`) fazia quem comparasse com o site do
 * GuitPlay estranhar. Se o preço do app mudar, muda aqui também.
 *
 * O ACESSO NÃO É AUTOMÁTICO (08/12/2026): é gerado pela equipe depois da
 * inscrição. A página diz isso no FAQ; mudar lá quando o webhook existir.
 */
export const GUITPLAY_NA_FORMACAO = {
  plano: "Professor",
  meses: 12,
  mensal: 27,
  url: "https://guitplay.com",
} as const;

/** O que custam os 12 meses para quem assina à parte (12 × R$ 27). */
export const VALOR_GUITPLAY_NA_FORMACAO =
  GUITPLAY_NA_FORMACAO.mensal * GUITPLAY_NA_FORMACAO.meses;

/** Soma exibida no "e mais estes bônus". Idêntica em todas as páginas de estudante. */
export function totalDosBonus(pagina: PaginaVenda): number {
  return bonusDaPagina(pagina).reduce((soma, b) => soma + b.valor, 0);
}

/* ------------------------------------------------------------- formatação */

/** "R$1.497,00" — mesmo formato usado em todas as páginas de venda. */
export function formatarBRL(valor: number): string {
  return `R$${valor.toLocaleString("pt-BR", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

/** "R$ 147" — sem centavos, para as etiquetas de bônus. */
export function formatarInteiroBRL(valor: number): string {
  return `R$ ${valor.toLocaleString("pt-BR")}`;
}
