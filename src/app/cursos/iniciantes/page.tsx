import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import About from "@/components/About";
import { WHATSAPP_COURSE_MESSAGES } from "@/lib/links";
import VideoTestimonials from "@/components/VideoTestimonials";
import PromoBanner from "@/components/sales/PromoBanner";
import IniciantesHero from "@/components/sales/IniciantesHero";
import FeatureBadges from "@/components/sales/FeatureBadges";
import SalesWhyLearn from "@/components/sales/SalesWhyLearn";
import CourseModules from "@/components/sales/CourseModules";
import LearnForReal from "@/components/sales/LearnForReal";
import WhoIsItFor from "@/components/sales/WhoIsItFor";
import PricingCTA from "@/components/sales/PricingCTA";
import ValueStack from "@/components/sales/ValueStack";
import Guarantee from "@/components/sales/Guarantee";
import FinalCTA from "@/components/sales/FinalCTA";
import Faq from "@/components/sales/Faq";
import { iniciantesFaqs } from "@/components/sales/faqData";
import StickyMobileCTA from "@/components/sales/StickyMobileCTA";
import Trilhas from "@/components/sales/Trilhas";
import ComparaOfertas from "@/components/sales/ComparaOfertas";
import {
  TRILHA_CARRO_CHEFE,
  bonusDaPagina,
  checkoutDaPagina,
  formatarBRL,
  formatarInteiroBRL,
  precoDaPagina,
  totalDosBonus,
  trilhasDaPagina,
} from "@/lib/ofertas";

// Mesmo produto das outras duas páginas de estudante: preço, bônus e checkout
// saem todos de src/lib/ofertas.ts. Ver a skill `precificacao`.
const preco = precoDaPagina("iniciantes");
const bonus = bonusDaPagina("iniciantes");

export const metadata: Metadata = {
  alternates: { canonical: "/cursos/iniciantes" },
  title: "Curso de Violão para Iniciantes - Amigo Violão",
  description:
    "Toque violão passando por pequenos degraus bem testados e dimensionados. Curso para iniciantes com o professor Ricardo Novais.",
};

const courseJsonLd = {
  "@context": "https://schema.org",
  "@type": "Course",
  name: "Curso de Violão para Iniciantes",
  description:
    "Toque violão passando por pequenos degraus bem testados e dimensionados. Curso para iniciantes com o professor Ricardo Novais.",
  url: "https://amigoviolao.com/cursos/iniciantes",
  inLanguage: "pt-BR",
  provider: {
    "@type": "Organization",
    name: "Amigo Violão",
    url: "https://amigoviolao.com",
  },
  offers: {
    "@type": "Offer",
    price: preco.aVista.toFixed(2),
    priceCurrency: "BRL",
    category: "Paid",
    availability: "https://schema.org/InStock",
  },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: iniciantesFaqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: { "@type": "Answer", text: faq.answer },
  })),
};

const badges = [
  "Curso super gradual e acessível",
  "Estude quando e de onde quiser",
  "Aprendizado completo",
];

const whyLearnFeatures = [
  {
    title: "O Amigo Violão é líder",
    description:
      "Em ensinar violão de forma gradual e eficaz, inclusive para quem já tentou e não conseguiu.",
  },
  {
    title: "Tudo começa aqui",
    description:
      "Acesse aulas, exercícios, playbacks, cifras, tabs e suporte direto.",
  },
  {
    title: "Aprenda com os melhores!",
    description:
      "Professores especialistas em didática. Ensinar é uma arte que valorizamos.",
  },
  {
    title: "Para toda a família",
    description:
      "O acesso inclui este e muitos outros cursos, para que toda a família aprenda.",
  },
];

const modules = [
  {
    title: "Músicas cifradas",
    image:
      "/images/legacy/design-sem-nome74.webp",
  },
  {
    title: "Solos para violão",
    image:
      "/images/legacy/copia-de-sem-nome11.webp",
  },
  {
    title: "Melodias lindas",
    image:
      "/images/legacy/copia-de-sem-nome12.webp",
  },
];

const videos = [
  { duration: "01:43", name: "Fátima", youtubeId: "Ke3r2ffbz2A" },
  { duration: "02:03", name: "Sizenando", youtubeId: "eajqt7bQkGQ" },
  { duration: "01:17", name: "Bella", youtubeId: "pgj2c2Vhgo4" },
  { duration: "01:09", name: "Wilkerson", youtubeId: "4tNNyEJbgvg" },
];

const audience = [
  "Pessoas de todas as idades que amam o violão e querem tocar também;",
  "Para quem já tentou e não conseguiu aprender;",
  "Para quem quer aumentar o repertório e tocar com os amigos;",
];

const valueStackCoreItems = [
  "As 3 Trilhas completas — Iniciantes, Clássico e Infantil (14 cursos)",
  "Cifras facilitadas, Dicionário de Ritmos e repertório popular",
  "Acesso vitalício, com app para celular, tablet e TV",
  "Comunidade de alunos e suporte por WhatsApp",
  "Garantia incondicional de 30 dias",
];

const valueStackBonuses = bonus.map((b) => ({
  label: b.titulo,
  value: formatarInteiroBRL(b.valor),
  description: b.descricao,
}));

export default function CursoParaIniciantesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(courseJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <Header studentCtas={false} />
      <main className="flex-1 zoom-images">
        <PromoBanner text="⭐ Mais de 1.600 alunos • 🎸 14 cursos inclusos • ⚡ Acesso imediato • 🛡️ 30 dias de garantia" />
        <IniciantesHero />
        <FeatureBadges badges={badges} />
        <SalesWhyLearn features={whyLearnFeatures} />
        <CourseModules
          heading="Conteúdos do curso de violão para iniciantes:"
          modules={modules}
        />
        <VideoTestimonials videos={videos} aspect="video" />
        <LearnForReal />
        <WhoIsItFor
          audience={audience}
          image={{
            src: "/images/legacy/violao-online.webp",
            alt: "Ilustração de aula de violão online",
            width: 600,
            height: 400,
          }}
        />
        <Trilhas
          heading="E você ainda leva as outras duas trilhas"
          subheading="O acesso não para nos primeiros acordes. Quando você quiser ler partitura ou ensinar seus filhos, o conteúdo já está lá — no mesmo login e sem pagar nada a mais."
          trilhas={trilhasDaPagina("iniciantes")}
          destaque={TRILHA_CARRO_CHEFE.iniciantes}
          rotuloDestaque="O seu ponto de partida"
          rotuloSecundario="Você também leva"
        />

        <ComparaOfertas atual="estudantes" />

        <About whatsappMessage={WHATSAPP_COURSE_MESSAGES.iniciantes} />
        <ValueStack
          coreItems={valueStackCoreItems}
          bonuses={valueStackBonuses}
          totalNote={`Somando apenas os bônus, são ${formatarInteiroBRL(
            totalDosBonus("iniciantes"),
          )} que você leva sem pagar nada a mais.`}
        />
        <PricingCTA
          eyebrow="Um único pagamento e acesso vitalício aos 14 cursos."
          heading="Comece hoje e tenha um caminho completo para evoluir no violão."
          ctaText="SIM! QUERO MUITO APRENDER VIOLÃO!"
          inclusions={null}
          checkoutUrl={checkoutDaPagina("iniciantes")}
          anchorPrice={preco.ancora}
          installments={preco.parcelas}
          installmentPrice={preco.parcela}
          cashPrice={preco.aVista}
          campanha={preco.campanha}
        />
        <Guarantee text="Experimente o curso por 30 dias. Se você não gostar por qualquer motivo, é só pedir o reembolso pela Hotmart e devolvemos 100% do valor, sem perguntas e sem burocracia. Todo o risco é nosso." />
        <Faq faqs={iniciantesFaqs} />
        <FinalCTA
          heading="Você está a um passo de tocar suas primeiras músicas"
          subtext="Comece hoje. Se em até 30 dias você achar que não é para você, devolvemos 100% do valor — sem perguntas."
          ctaText="QUERO APRENDER VIOLÃO AGORA"
          checkoutUrl={checkoutDaPagina("iniciantes")}
        />
      </main>
      <Footer />
      <StickyMobileCTA
        label="Quero tocar violão do zero"
        price={`${preco.parcelas}x de ${formatarBRL(preco.parcela)}`}
      />
    </>
  );
}
