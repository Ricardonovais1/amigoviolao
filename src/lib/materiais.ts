/**
 * Materiais grátis oferecidos nos vídeos do canal (o PDF de uma música, com a
 * tablatura e a letra). Cada um vira três páginas fora do Google:
 *
 *   /pdf/<slug>               — o pedido: e-mail + «sou aluno / sou professor»
 *   /pdf/<slug>/criancas      — obrigado do aluno: o PDF e a página do curso
 *                               para crianças, com o preço do momento
 *   /pdf/<slug>/professores   — obrigado do professor: o PDF e a formação
 *
 * O e-mail vai para a Brevo pela Lambda lambda/material/handler.py, que também
 * manda o PDF por e-mail. O link do PDF precisa existir nos dois lugares (aqui
 * e no MATERIAIS do handler) — o handler não lê este arquivo.
 */
export type Material = {
  slug: string;
  titulo: string;
  autor: string;
  /** Uma linha sobre o que vem no PDF. */
  conteudo: string;
  /** Caminho do PDF em public/. */
  pdf: string;
  /** Imagem da página de pedido (um quadro da aula). */
  imagem: { src: string; width: number; height: number; alt: string };
};

export const MATERIAIS: Material[] = [
  {
    slug: "amor-impossivel",
    titulo: "Amor Impossível",
    autor: "Irmão do Jorel",
    conteudo: "Tablatura e letra, do jeito que eu ensino na aula do canal.",
    pdf: "/downloads/amor-impossivel-irmao-do-jorel-amigoviolao-com-pdf.pdf",
    imagem: {
      src: "/images/materiais/amor-impossivel.webp",
      width: 1280,
      height: 720,
      alt: "A aula de Amor Impossível no canal Amigo Violão: o violão, a tablatura e a letra na tela",
    },
  },
];

export function materialPorSlug(slug: string): Material | undefined {
  return MATERIAIS.find((m) => m.slug === slug);
}

