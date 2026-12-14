import type { ReactNode } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import About from "@/components/About";
import PromoBanner from "@/components/sales/PromoBanner";
import ProvicHero from "@/components/sales/ProvicHero";
import BadgeStrip from "@/components/sales/BadgeStrip";
import CommonMistakes from "@/components/sales/CommonMistakes";
import LearnForReal from "@/components/sales/LearnForReal";
import CourseModules from "@/components/sales/CourseModules";
import FichaTecnica from "@/components/sales/FichaTecnica";
import WhoIsItFor from "@/components/sales/WhoIsItFor";
import ProvicFeatures from "@/components/sales/ProvicFeatures";
import ProvicTeachers from "@/components/sales/ProvicTeachers";
import TextTestimonials from "@/components/sales/TextTestimonials";
import ImageTestimonials from "@/components/sales/ImageTestimonials";
import ProfessorsShowcase from "@/components/sales/ProfessorsShowcase";
import Trilhas from "@/components/sales/Trilhas";
import ComparaOfertas from "@/components/sales/ComparaOfertas";
import GuitPlayIncluso from "@/components/sales/GuitPlayIncluso";
import LicencaMateriais from "@/components/sales/LicencaMateriais";
import PricingCTA from "@/components/sales/PricingCTA";
import ValueStack from "@/components/sales/ValueStack";
import Guarantee from "@/components/sales/Guarantee";
import FinalCTA from "@/components/sales/FinalCTA";
import Faq from "@/components/sales/Faq";
import StickyMobileCTA from "@/components/sales/StickyMobileCTA";
import {
  WHATSAPP_COURSE_MESSAGES,
  WHATSAPP_GREETING_UPGRADE,
  whatsappUrl,
} from "@/lib/links";
import {
  CONTEUDO,
  GUITPLAY_NA_FORMACAO,
  MODULOS_PROVIC,
  TRILHAS,
  VALOR_GUITPLAY_NA_FORMACAO,
  bonusDaPagina,
  checkoutDaPagina,
  formatarBRL,
  formatarDuracao,
  formatarInteiroBRL,
  precoDaPagina,
  totalDosBonus,
  valorDoUpgrade,
} from "@/lib/ofertas";

// Preço, bônus e checkout saem todos de src/lib/ofertas.ts — nenhum número
// desta página é digitado à mão. Ver .claude/skills/precificacao.
export const preco = precoDaPagina("professores");
const bonus = bonusDaPagina("professores");
const checkoutPadrao = checkoutDaPagina("professores");


const badges = [
  "Se torne um professor certificado",
  "Estude quando e de onde quiser",
  "Aprendizado completo",
];

const mistakes = [
  "Acreditar que todas as crianças vão aprender como nós mesmos aprendemos;",
  "Infantilizar demasiadamente a abordagem com as crianças;",
  "Facilitar ao máximo na explicação, com excelente didática, mas usando material que não leva em consideração a cognição infantil;",
  "Acreditar que ensinar para crianças, por ser mais “básico”, é mais fácil;",
];

const modules = [
  {
    title: "Cordas soltas",
    image:
      "/images/legacy/modulo-1-imagem-ilustrativa.webp",
  },
  {
    title: "Leitura gráfica",
    image:
      "/images/legacy/modulo-2-imagem-ilustrativa.webp",
  },
  {
    title: "Melodias pelo braço do violão",
    image:
      "/images/legacy/modulo-3-imagem-ilustrativa.webp",
  },
  {
    title: "Solinhos iniciais",
    image:
      "/images/legacy/modulo-4-imagem-ilustrativa.webp",
  },
  {
    title: "Músicas de acordes",
    image:
      "/images/legacy/modulo-5-imagem-ilustrativa.webp",
  },
  {
    title: "Primeiras peças solo",
    image:
      "/images/legacy/modulo-6-imagem-ilustrativa-1.webp",
  },
  {
    title: "Jogos didáticos",
    image:
      "/images/legacy/modulo-7-imagem-ilustrativa.webp",
  },
  {
    title: "Leitura relativa e absoluta",
    image:
      "/images/legacy/modulo-8-imagem-ilustrativa.webp",
  },
];

const bio = [
  "Sou bacharel em violão pela UFMG desde 2006.",
  "Tocar violão sempre foi minha paixão. E há 20 anos venho ensinando.",
  "As crianças abriram as portas para que eu me tornasse um didata do instrumento.",
  "O Amigo Violão abriu as portas do mundo para meu trabalho, através da internet.",
  "Eu valorizo os alunos que, apesar de terem um professor, são antes de tudo autodidatas, pois buscam o conhecimento.",
];

// A formação é a oferta principal: método docente + as 3 trilhas de aplicação
// + a credencial. Nada disso é bônus — chamar curso inteiro de brinde encolhe
// a promessa em vez de aumentá-la.
const valueStackCoreItems = [
  "Curso PROVIC completo, com acesso vitalício",
  "VEM — Violão para Educadores Musicais: musicalização e aula em grupo",
  "Organização e condução das aulas, uma aula do Módulo 0: como escolher o próximo passo de cada aluno",
  "As 3 Trilhas de Aplicação completas — Infantil, Iniciantes e Clássico",
  "Certificação de 45h após aprovação nas avaliações",
  "Atividades imprimíveis, PDFs e áudios para usar nas suas aulas",
  "Licença de uso de todo o material do Amigo Violão em PDF com os seus alunos",
  "Comunidade de professores Amigo Violão e suporte por WhatsApp",
  "Garantia incondicional de 30 dias",
];

// Os 12 meses de GuitPlay e a licença dos PDFs são INCLUSÃO, não bônus: o app
// passa do teto de R$ 197 de um bônus, e a licença não é um entregável à parte.
// Por isso ficam em destaque, com o preço de quem assina ao lado, e fora da
// soma do totalNote (regra de âncora — ver .claude/skills/precificacao).
const valueStackHighlights = [
  {
    tag: `${GUITPLAY_NA_FORMACAO.meses} meses`,
    label: `GuitPlay, plano ${GUITPLAY_NA_FORMACAO.plano}`,
    value: formatarInteiroBRL(VALOR_GUITPLAY_NA_FORMACAO),
    description:
      "O Método Amigo Violão pronto para atribuir, os quatro estúdios, os jogos, a prática em casa no celular do aluno, o acompanhamento, a sua página e as propostas.",
  },
  {
    tag: "Licença",
    label: "Todo o material do Amigo Violão em PDF",
    description:
      "Imprima, entregue e mande às famílias dos seus alunos, quantas vezes quiser, sem pagar direitos.",
  },
];

const valueStackBonuses = bonus.map((b) => ({
  label: b.titulo,
  value: formatarInteiroBRL(b.valor),
  description: b.descricao,
}));

export const faqs = [
  {
    question: "Este curso funciona só para professores ou para meu filho também?",
    answer:
      "A Formação é para quem vai ensinar. Mas ela inclui a Trilha Infantil completa, com o curso “Violão para Crianças” — então o seu filho pode estudar pelo mesmo acesso. Se você não pretende dar aulas, a turma de Estudantes já entrega as três trilhas por um valor menor; o que só existe aqui é a formação docente e a certificação.",
  },
  {
    question: "Qual a diferença entre esta formação e o curso para estudantes?",
    answer:
      "A turma de Estudantes traz as 3 Trilhas — Infantil, Iniciantes e Clássico — para quem quer aprender a tocar. A Formação de Professor traz tudo isso mais o método PROVIC (com a aula de organização e condução das aulas, no Módulo 0), o VEM, os bônus de carreira e a certificação de 45 horas. Quem já é aluno pode fazer o upgrade pelo WhatsApp, pagando só a diferença.",
  },
  {
    question: "Como é o acesso ao curso?",
    answer:
      "As aulas ficam na plataforma da Hotmart. Logo após a confirmação do pagamento você recebe o acesso no e-mail usado na compra e pode assistir pelo navegador ou pelo app da Hotmart.",
  },
  {
    question: "Este método funciona para aulas em grupo também?",
    answer:
      "Sim! A estratégia e aplicação das músicas e atividades do Método Amigo Violão PROVIC está 100% alinhada com as possibilidades e exigências de aulas em grupo.",
  },
  {
    question: "Esse curso funciona para ensinar violão para adolescentes e adultos também?",
    answer:
      "Sim. A metodologia Amigo Violão foi essencialmente desenhada para crianças, porém o conteúdo é apropriado para iniciar adultos e adolescentes com dificuldade de aprendizagem, ou que tenham preconceitos que por fim acabam por tornar o violão mais difícil do que é, sem necessidade. Além disso, você recebe acesso aos demais conteúdos do site, que o assistirão com alunos diversos.",
  },
  {
    question: "Professores sem experiência conseguem implementar?",
    answer:
      "Sim. Os vídeos são estruturados para quem está começando a dar aulas, passo a passo. Se você é pai ou mãe e quer só ensinar o seu filho, a oferta de Estudantes atende por um valor menor: a Formação é para quem ensina ou vai ensinar.",
  },
  {
    question: "Onde esse Método já foi aplicado? Realmente funciona?",
    answer:
      "Mais de 830 professores já fizeram o PROVIC pela Hotmart, de norte a sul do Brasil, com um alto índice de aprovação. Foi desenvolvido em aulas com centenas de alunos e reunido de forma organizada e inteligível neste curso.",
  },
  {
    question: "É preciso saber ler partituras?",
    answer:
      "Não, pois 95% do que fazemos nas aulas com as crianças não chega a abordar este assunto. E caso você ainda não tenha esse conhecimento, a Trilha Clássico inclui os cursos de Leitura musical e Teoria musical, voltados exatamente para isso, de forma prática.",
  },
  {
    question: "Nesse método, o professor precisa ter alguma formação prévia?",
    answer:
      "Não! Toda estratégia e aplicação da metodologia Amigo Violão é extremamente acessível e poderá ser usada por quem quer que se disponha a isso. Porém, para ser um professor certificado precisará passar pelas avaliações do curso.",
  },
  {
    question: "Serve para quem nunca ensinou?",
    answer:
      "Sim, independente do seu nível de experiência você conseguirá ter resultados. Passei muitos anos até desenvolver tudo isso, mas receber pronto é bem mais simples.",
  },
  {
    question: "O Curso é muito longo? São quantos módulos e aulas?",
    answer:
      `Meu objetivo é que você estude 100% do curso e aplique o máximo possível, então ele é direto ao ponto. O PROVIC tem ${CONTEUDO.provic.modulos} módulos, com ${CONTEUDO.provic.aulas} videoaulas e cerca de ${formatarDuracao(CONTEUDO.provic.segundos)} de aula; com os bônus, são ${CONTEUDO.provicComBonus.aulas} videoaulas e ${formatarDuracao(CONTEUDO.provicComBonus.segundos)}. O VEM soma mais ${CONTEUDO.vem.aulas} videoaulas, ${formatarDuracao(CONTEUDO.vem.segundos)}. E as 3 Trilhas vêm completas, com os seus próprios cursos.`,
  },
  {
    question: "Quantas horas de estudo precisa por dia para ter resultados?",
    answer:
      "Se você estudar 30min por dia e aplicar, conseguirá evoluir rapidamente com a metodologia do PROVIC.",
  },
  {
    question: "Como são as avaliações do curso PROVIC?",
    answer:
      "São de 3 tipos: 1 – Perguntas de múltipla escolha dentro da área de membros; 2 – Avaliações escritas; 3 – Vídeos enviados para avaliação. Aprovado nas três, você recebe o certificado de 45 horas, emitido pelo Amigo Violão em até 15 dias.",
  },
  {
    question: "O curso é online ou ao vivo?",
    answer:
      "As aulas são gravadas, você receberá nossa área de membros com todo o conteúdo em vídeo, PDFs, Áudios e ainda as atualizações e suporte exclusivo pelo grupo de alunos e whatsapp.",
  },
  {
    question: "Quanto tempo de acesso?",
    answer:
      "O acesso é vitalício, a tudo — formação, trilhas e bônus — pela plataforma da Hotmart, numa única turma.",
  },
  {
    question: "O que exatamente está incluído?",
    answer:
      "A formação docente (o PROVIC, com a aula de organização e condução das aulas no Módulo 0, e o VEM), as 3 Trilhas de Aplicação completas — Infantil, Iniciantes e Clássico, com 14 cursos entre elas — a certificação de 45 horas, 12 meses do GuitPlay no plano Professor, a licença de uso de todo o material do Amigo Violão em PDF com os seus alunos, a comunidade de professores e os bônus de carreira: o Calendário do Professor, o Guia de Precificação e Captação de Alunos e o Kit de Credenciamento.",
  },
  {
    question: "O que é o GuitPlay e como funciona o ano grátis?",
    answer:
      `O GuitPlay é o app do Amigo Violão para professores de violão: você escreve o material nos quatro estúdios (gráfico, Big TAB, cifras e partituras), atribui músicas, jogos e tarefas a cada aluno, ele pratica em casa pelo celular e você acompanha o que aconteceu durante a semana. O Método Amigo Violão já vem lá dentro, pronto para usar. Quem faz a Formação recebe ${GUITPLAY_NA_FORMACAO.meses} meses do plano ${GUITPLAY_NA_FORMACAO.plano} sem pagar nada a mais — quem assina à parte paga ${formatarInteiroBRL(GUITPLAY_NA_FORMACAO.mensal)} por mês. O acesso não é automático: depois da sua inscrição, a nossa equipe gera o seu acesso ao GuitPlay e envia para você.`,
  },
  {
    question: `O que acontece com o GuitPlay depois dos ${GUITPLAY_NA_FORMACAO.meses} meses?`,
    answer:
      `Você decide. Se quiser continuar com o plano ${GUITPLAY_NA_FORMACAO.plano}, é só assinar. Se não, a sua conta continua no plano gratuito do GuitPlay. O acesso aos cursos da Formação é vitalício e não depende do app.`,
  },
  {
    question: "Posso usar os PDFs do Amigo Violão com os meus alunos?",
    answer:
      "Pode — esse é justamente um dos diferenciais da Formação. Todo o material do Amigo Violão em PDF fica licenciado para você usar nas suas aulas: imprimir quantas cópias quiser, entregar e enviar aos seus alunos e às famílias, em aula particular, em grupo, online ou na escola onde você trabalha. Cada PDF que você baixa vem identificado com os seus dados de aluno, e é isso que faz dele a sua licença. Ela é pessoal: não inclui revender o material, publicá-lo na internet nem repassá-lo a outros professores.",
  },
  {
    question: "Quais são os bônus?",
    answer:
      "São três, e todos tratam do lado comercial da profissão, que nenhum curso do catálogo cobre: o Calendário do Professor, que monta o calendário e o contrato do seu aluno garantindo as suas semanas de férias remuneradas; o Guia de Precificação e Captação de Alunos; e o Kit de Credenciamento, com a arte do cartão de visita e o selo de professor credenciado. O curso te ensina a ensinar — os bônus te ensinam a viver disso.",
  },
  {
    question: "Como funciona a garantia?",
    answer:
      "A garantia é incondicional: você tem 30 dias a partir da compra para pedir o reembolso integral, sem precisar justificar. O pedido é feito na própria Hotmart, na área de compras da sua conta, com o e-mail usado no pagamento. Se precisar de ajuda, é só escrever para falarcom@amigoviolao.com.",
  },
  {
    question: "Tem aplicativo para assistir às aulas?",
    answer:
      "Sim! O acesso às aulas é feito pela plataforma da Hotmart, que tem aplicativo gratuito para celular e tablet (Android e iOS). É só baixar o app da Hotmart, entrar com o e-mail usado na compra e todo o curso estará lá — dá inclusive para baixar as aulas dentro do app e assistir sem internet (o download fica só no aplicativo).",
  },
  {
    question: "É possível assistir pela TV?",
    answer:
      "Sim! Você pode assistir de três formas: abrindo a plataforma pelo navegador da sua smart TV, transmitindo do celular para a TV via Chromecast ou AirPlay pelo app da Hotmart, ou espelhando a tela do celular. Na tela grande fica muito mais fácil acompanhar as aulas.",
  },
];

export const courseJsonLd = {
  "@context": "https://schema.org",
  "@type": "Course",
  name: "Curso PROVIC - Professor de Violão para Crianças",
  description:
    "Formação online para professores de violão para crianças, com o professor Ricardo Novais: método PROVIC, VEM, as 3 trilhas de aplicação, certificado de 45 horas e 12 meses de GuitPlay. Acesso vitalício.",
  url: "https://amigoviolao.com/cursos/professores",
  inLanguage: "pt-BR",
  provider: {
    "@type": "Organization",
    name: "Amigo Violão",
    url: "https://amigoviolao.com",
  },
  // O preço estruturado sai da mesma fonte do preço exibido: divergir entre os
  // dois é inconsistência que o Google lê.
  offers: {
    "@type": "Offer",
    price: preco.aVista.toFixed(2),
    priceCurrency: "BRL",
    availability: "https://schema.org/InStock",
    url: "https://amigoviolao.com/cursos/professores",
  },
};

export const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: { "@type": "Answer", text: faq.answer },
  })),
};

const TOTAL_CURSOS = TRILHAS.reduce((soma, t) => soma + t.cursos.length, 0);

// Público decidido pelo Ricardo em 14/12/2026: quem ensina ou vai ensinar.
// Pai que só quer ensinar o filho vai para Estudantes.
const paraQuemE = [
  "Professores de violão que dão ou vão dar aulas para crianças;",
  "Músicos que querem começar a dar aulas, mesmo sem experiência didática;",
  "Educadores musicais que usam o violão na musicalização e em aulas em grupo;",
  "Professores que também ensinam iniciantes adolescentes e adultos.",
];

const paraQuemNaoE = [
  "Para quem só quer aprender a tocar, ou para o pai e a mãe que querem ensinar só o próprio filho: a oferta de Estudantes traz as mesmas três trilhas por um valor menor.",
  "Para quem procura aulas ao vivo: as aulas são gravadas, e as dúvidas são tiradas na comunidade de professores e pelo WhatsApp.",
];

const linkFicha =
  "font-semibold text-primary-dark underline decoration-primary-dark/30 underline-offset-2 hoverable:decoration-primary-dark";

/**
 * Ficha técnica (auditoria do Muse, 11/12/2026): o que um professor precisa
 * para comparar a Formação com Estudantes e com outros cursos, no topo e em
 * texto. Aulas e horas: contagem do Hotmart Club em ofertas.ts (CONTEUDO).
 */
const totalParcelado = Math.round(preco.parcelas * preco.parcela * 100) / 100;
const ficha = [
  {
    rotulo: "Para quem é",
    valor:
      "Quem ensina ou vai ensinar violão: professores, músicos que querem dar aulas e educadores musicais. Não exige formação prévia nem leitura de partitura.",
  },
  {
    rotulo: "Professor",
    valor:
      "Ricardo Novais, bacharel em violão pela UFMG, que ensina violão há 20 anos e criou o método Amigo Violão.",
  },
  {
    rotulo: "PROVIC (Professor de Violão para Crianças)",
    valor: `O método de ensino: ${CONTEUDO.provic.modulos} módulos, ${CONTEUDO.provic.aulas} videoaulas, cerca de ${formatarDuracao(CONTEUDO.provic.segundos)} de aula. Com os bônus, ${CONTEUDO.provicComBonus.aulas} videoaulas e ${formatarDuracao(CONTEUDO.provicComBonus.segundos)}. A aula de organização e condução das aulas está no Módulo 0.`,
  },
  {
    rotulo: "VEM (Violão para Educadores Musicais)",
    valor: `Musicalização e aula em grupo com o violão: ${CONTEUDO.vem.aulas} videoaulas, cerca de ${formatarDuracao(CONTEUDO.vem.segundos)} de aula.`,
  },
  {
    rotulo: "Para aplicar com os alunos",
    valor: `As 3 trilhas completas, Infantil, Iniciantes e Clássico: ${TOTAL_CURSOS} cursos com o repertório e o material que você leva para a sala de aula.`,
  },
  {
    rotulo: "Certificado",
    valor:
      "45 horas, depois da aprovação nas avaliações: múltipla escolha, prova escrita e vídeos corrigidos. Emitido pelo Amigo Violão em até 15 dias.",
  },
  {
    rotulo: "GuitPlay",
    valor: `${GUITPLAY_NA_FORMACAO.meses} meses do plano ${GUITPLAY_NA_FORMACAO.plano} inclusos. Depois, você assina se quiser; senão, a conta segue no plano gratuito.`,
  },
  {
    rotulo: "Licença dos PDFs",
    valor:
      "Todo o material do Amigo Violão em PDF para usar com os seus alunos. A licença é pessoal: não inclui revender, publicar nem repassar a outros professores.",
  },
  {
    rotulo: "Formato e acesso",
    valor:
      "Aulas gravadas na Hotmart, no navegador, no app ou na TV. Acesso vitalício.",
  },
  {
    rotulo: "Suporte",
    valor: "Comunidade de professores e WhatsApp.",
  },
  {
    rotulo: "Preço",
    valor: (
      <>
        {formatarBRL(preco.aVista)} à vista ou {preco.parcelas}x de{" "}
        {formatarBRL(preco.parcela)} (total {formatarBRL(totalParcelado)}).{" "}
        <a href="#comprar" className={linkFicha}>
          Ver o preço
        </a>
      </>
    ),
  },
  {
    rotulo: "Já é aluno de Estudantes?",
    valor: (
      <>
        Você passa para a Formação pagando só a diferença,{" "}
        {formatarBRL(valorDoUpgrade())}, pelo{" "}
        <a href={whatsappUrl(WHATSAPP_GREETING_UPGRADE)} className={linkFicha}>
          WhatsApp
        </a>
        .
      </>
    ),
  },
  {
    rotulo: "Garantia",
    valor: "30 dias, incondicional, pedida pela própria Hotmart.",
  },
  {
    rotulo: "Nome na Hotmart",
    valor:
      "NAVE AMIGO VIOLÃO, a plataforma que reúne os cursos. É o nome que aparece no checkout e no recibo.",
  },
];

/**
 * A página de venda da formação de professores. A rota /cursos/professores a
 * usa como está; a página de obrigado de um material grátis passa `topo` (o
 * download do PDF) — a mesma página e o MESMO preço. (Sem oferta própria para
 * quem baixa o PDF: decisão do Ricardo, 26/11/2026 — o preço do momento, com
 * a campanha quando há uma.)
 */
export default function PaginaProfessores({
  topo,
}: {
  topo?: ReactNode;
}) {
  const checkout = checkoutPadrao;
  const v = preco;
  return (
    <>
      <Header studentCtas={false} />
      <main className="flex-1 zoom-images">
        {topo}
        <PromoBanner
          text="🎸 Formação + 14 cursos inclusos • 📱 1 ano de GuitPlay grátis • 🛡️ 30 dias de garantia"
          color="teal"
        />
        <ProvicHero />
        <BadgeStrip badges={badges} />
        <FichaTecnica
          heading="A formação em resumo"
          intro="A Formação de Professores tem tudo o que a oferta de Estudantes tem, mais a formação para ensinar: o PROVIC, o VEM, o certificado, o GuitPlay e a licença dos PDFs."
          itens={ficha}
        />
        <WhoIsItFor
          audience={paraQuemE}
          notFor={paraQuemNaoE}
          image={{
            src: "/images/legacy/ilustracao-iii.webp",
            alt: "Ilustração de professor ensinando violão",
            width: 640,
            height: 497,
          }}
        />

        <CourseModules
          heading="Módulos do curso Provic:"
          modules={modules}
          columns={4}
          captions={false}
          programa={{
            titulo: `Os ${MODULOS_PROVIC.length} módulos do PROVIC, como estão na plataforma`,
            itens: MODULOS_PROVIC.map((nome, i) => `Módulo ${i}: ${nome}`),
            nota: `${CONTEUDO.provic.aulas} videoaulas, cerca de ${formatarDuracao(CONTEUDO.provic.segundos)} de aula, mais os bônus: Mais músicas com cordas soltas, Músicas de filmes e o Dicionário de Batidas.`,
          }}
        />

        <Trilhas
          heading="As 3 Trilhas de Aplicação"
          subheading="A Formação te habilita a ensinar nas três vertentes. Cada trilha é o método pronto de uma delas, com o repertório e o material de apoio que a sustenta — não são bônus, são o que você vai levar para a sua sala de aula."
          trilhas={TRILHAS}
          destaque="infantil"
          rotuloDestaque="A metodologia"
          rotuloSecundario="Também incluso"
        />

        <GuitPlayIncluso />

        <LicencaMateriais />

        <ComparaOfertas
          atual="professores"
          subheading="Se você não pretende dar aulas, Estudantes já entrega as três trilhas por um valor menor. O que só existe aqui é a formação para ensinar."
        />

        <CommonMistakes
          headingHighlight="4 Erros Principais do Ensino"
          headingRest="do Violão para Crianças:"
          highlightColor="primary"
          items={mistakes}
          image={{
            src: "/images/legacy/ilustracao-1.webp",
            alt: "Ilustração de material de estudo de violão",
            width: 640,
            height: 701,
          }}
        />

        <div className="bg-white py-2">
          <hr className="mx-auto max-w-4xl border-primary/40" />
        </div>

        <LearnForReal
          headingHighlight="aulas de violão:"
          headingRest="Seja eficiente nas suas"
          highlightPosition="second"
          paragraph="O que o Professor de Violão credenciado na metodologia Amigo Violão sabe fazer é identificar as músicas e atividades certas para cada momento de seus alunos. E isso requer conhecimentos de ordem prática e conceitual. Cada aluno traz seus sonhos e desejos, que não devem ser ignorados, mas sim incorporados à didática e às estratégias de aula."
          image={{
            src: "/images/legacy/ilustracao-iii.webp",
            alt: "Ilustração de professor ensinando violão",
            width: 640,
            height: 497,
          }}
          imagePosition="left"
        />

        <ProvicFeatures />

        <About
          paragraphs={bio}
          whatsappMessage={WHATSAPP_COURSE_MESSAGES.professores}
          seam={false}
        />

        <ProvicTeachers />
        <ProfessorsShowcase />
        <TextTestimonials />
        <ImageTestimonials />

        <ValueStack
          heading="Tudo o que você recebe hoje:"
          coreItems={valueStackCoreItems}
          highlights={valueStackHighlights}
          bonuses={valueStackBonuses}
          bonusesIntro="O curso te ensina a ensinar — os bônus te ensinam a viver disso."
          totalNote={`Somando apenas os bônus, são ${formatarInteiroBRL(
            totalDosBonus("professores"),
          )} que você leva sem pagar nada a mais.`}
        />

        <PricingCTA
          eyebrow="Com dois alunos novos em três meses, a formação já se pagou."
          heading="Invista na formação que pode transformar sua carreira como professor de violão."
          ctaText="COMECE AGORA A FORMAÇÃO"
          checkoutUrl={checkout}
          anchorPrice={v.ancora}
          installments={v.parcelas}
          installmentPrice={v.parcela}
          cashPrice={v.aVista}
          campanha={preco.campanha}
          inclusions={null}
          // "comprar" é o id que o botão do hero e o CTA fixo do mobile
          // procuram. Esta página usava "comprar-final", de quando havia dois
          // blocos de preço — os dois âncoras caíam no vazio.
          sectionId="comprar"
        />

        <Guarantee text="Você tem 30 dias de garantia incondicional. Faça o curso e comece a aplicar a metodologia nas suas aulas; se por qualquer motivo achar que não é para você, peça o reembolso pela Hotmart dentro desse prazo e devolvemos 100% do valor investido, sem perguntas." />

        <Faq faqs={faqs} />

        <FinalCTA
          heading="Você está a um passo de transformar as suas aulas de violão"
          subtext="Comece hoje com a metodologia PROVIC. Você tem 30 dias de garantia para colocar tudo em prática com os seus alunos."
          ctaText="QUERO SER UM PROFESSOR AMIGO VIOLÃO"
          checkoutUrl={checkout}
          guaranteeNote="Garantia incondicional de 30 dias · Compra segura via Hotmart"
        />
      </main>
      <Footer />
      <StickyMobileCTA
        label="Quero ser um professor melhor"
        price={`${v.parcelas}x de ${formatarBRL(v.parcela)}`}
      />
    </>
  );
}
