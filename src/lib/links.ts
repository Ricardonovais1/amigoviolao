// Os checkouts de cada página saem de src/lib/ofertas.ts (checkoutDaPagina).
// Não há mais checkout padrão aqui: um fallback antigo levaria a uma oferta
// que já não existe sem ninguém perceber.

/**
 * Area do aluno ("Já sou aluno"). Portal unificado da propria Hotmart: o aluno
 * loga com o e-mail da compra e ve TODOS os produtos que ja comprou (Crianças,
 * Iniciantes, Clássico, Completo/PROVIC, ...) em "Minhas Compras", cada um com
 * link pro seu club.
 *
 * Deliberadamente nao aponta pro club de um produto especifico (ex.: o antigo
 * .../club/nave-amigo-violao/auth/login): como cada pacote e vendido como um
 * produto Hotmart separado, um link fixo por produto so funcionaria pra quem
 * comprou aquele produto e desviaria os demais. consumer.hotmart.com nao
 * depende de qual produto o aluno tem -- nao precisa de manutencao quando um
 * pacote novo entra no catálogo.
 */
export const HOTMART_CLUB_LOGIN_URL = "https://consumer.hotmart.com";

export const WHATSAPP_NUMBER = "5531991420455";

/** Primeira parte, igual em todas as páginas — o "Olá!" só existe aqui. */
const WHATSAPP_GREETING = "Olá! Estou no site do Amigo Violão.";

export const WHATSAPP_DEFAULT_MESSAGE = `${WHATSAPP_GREETING} Gostaria de obter algumas informações.`;

/** Mensagem por curso — a chave é o slug em /cursos/<slug>. */
export const WHATSAPP_COURSE_MESSAGES = {
  criancas: `${WHATSAPP_GREETING} Estou buscando informações sobre o curso de violão para crianças.`,
  iniciantes: `${WHATSAPP_GREETING} Estou buscando informações sobre o curso de violão para iniciantes.`,
  classico: `${WHATSAPP_GREETING} Estou buscando informações sobre o curso de violão clássico.`,
  flamenco: `${WHATSAPP_GREETING} Estou buscando informações sobre o curso de técnicas de violão flamenco.`,
  professores: `${WHATSAPP_GREETING} Estou buscando informações sobre o curso para professores (PROVIC).`,
} as const;

/** Quem já é aluno de Estudantes e quer passar para a Formação (upgrade). */
export const WHATSAPP_GREETING_UPGRADE = `${WHATSAPP_GREETING} Já sou aluno de Estudantes e quero fazer o upgrade para a Formação de Professores.`;

/**
 * A página /links é a da bio do Instagram: quem chega ali não está "no site",
 * por isso a saudação é outra.
 */
export const WHATSAPP_AULAS_PARTICULARES =
  "Olá, Ricardo! Vim pelo Instagram e quero saber sobre as aulas particulares de violão.";

export function whatsappUrl(message: string = WHATSAPP_DEFAULT_MESSAGE) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
