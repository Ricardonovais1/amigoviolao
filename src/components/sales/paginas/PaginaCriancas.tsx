import type { ReactNode } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import About from "@/components/About";
import { WHATSAPP_COURSE_MESSAGES } from "@/lib/links";
import VideoTestimonials from "@/components/VideoTestimonials";
import ImageTestimonials from "@/components/sales/ImageTestimonials";
import PromoBanner from "@/components/sales/PromoBanner";
import SalesHero from "@/components/sales/SalesHero";
import FeatureBadges from "@/components/sales/FeatureBadges";
import SalesWhyLearn from "@/components/sales/SalesWhyLearn";
import CourseModules from "@/components/sales/CourseModules";
import CommonMistakes from "@/components/sales/CommonMistakes";
import WhoIsItFor from "@/components/sales/WhoIsItFor";
import PricingCTA from "@/components/sales/PricingCTA";
import ValueStack from "@/components/sales/ValueStack";
import Guarantee from "@/components/sales/Guarantee";
import FinalCTA from "@/components/sales/FinalCTA";
import Faq from "@/components/sales/Faq";
import { defaultFaqs } from "@/components/sales/faqData";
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

// Preço, bônus e checkout saem de src/lib/ofertas.ts — as páginas de
// estudante vendem o mesmo produto e não podem divergir. Ver a skill
// `precificacao`.
export const preco = precoDaPagina("criancas");
const bonus = bonusDaPagina("criancas");
export const faqs = defaultFaqs;

const coreItems = [
  "As 3 Trilhas completas — Infantil, Iniciantes e Clássico (14 cursos)",
  "Jogos musicais interativos para manter a criança motivada",
  "Acesso vitalício, com app para celular, tablet e TV",
  "Comunidade de alunos e suporte por WhatsApp",
  "Garantia incondicional de 30 dias",
];

const screenshots = [
  {
    src: "/images/criancas/depoimentos/depoimento-1.webp",
    width: 591,
    height: 573,
    alt: "Comentários de pais sobre as aulas de violão para crianças do Amigo Violão",
  },
  {
    src: "/images/criancas/depoimentos/depoimento-2.webp",
    width: 900,
    height: 1600,
    alt: "Depoimento no Instagram de aluna que aprendeu violão com o Amigo Violão ainda criança",
  },
  {
    src: "/images/criancas/depoimentos/depoimento-3.webp",
    width: 900,
    height: 1600,
    alt: "Pai e filha tocando violão juntos com o método Amigo Violão",
  },
];

const bonusFormatado = bonus.map((b) => ({
  label: b.titulo,
  value: formatarInteiroBRL(b.valor),
  description: b.descricao,
}));

/**
 * A página de venda do curso para crianças. A rota /cursos/criancas a usa como
 * está; a página de obrigado de um material grátis passa `topo` (o download do
 * PDF) — a mesma página e o MESMO preço, sem cópia para manter em dia. (Sem
 * oferta própria para quem baixa o PDF: decisão do Ricardo, 26/11/2026 — a
 * página mostra o preço do momento, com a campanha quando há uma.)
 */
export default function PaginaCriancas({
  topo,
}: {
  topo?: ReactNode;
}) {
  const checkout = checkoutDaPagina("criancas");
  const v = preco;
  return (
    <>
      <Header studentCtas={false} />
      <main className="flex-1 zoom-images">
        {topo}
        <PromoBanner text="⭐ Mais de 1.600 alunos • 🎸 14 cursos inclusos • ⚡ Acesso imediato • 🛡️ 30 dias de garantia" />
        <SalesHero />
        <FeatureBadges />
        <SalesWhyLearn />
        <CourseModules />
        <VideoTestimonials aspect="video" />
        <ImageTestimonials
          heading="O que as famílias estão dizendo"
          subheading="Mensagens reais de pais e crianças aprendendo violão com o Amigo Violão."
          screenshots={screenshots}
        />
        <CommonMistakes />
        <WhoIsItFor />

        <Trilhas
          heading="E você ainda leva as outras duas trilhas"
          subheading="O acesso não é só o curso infantil. São as três trilhas completas, no mesmo login e sem pagar nada a mais — para o seu filho aprender e para você aprender junto."
          trilhas={trilhasDaPagina("criancas")}
          destaque={TRILHA_CARRO_CHEFE.criancas}
          rotuloDestaque="O curso do seu filho"
          rotuloSecundario="Você também leva"
        />


        <ComparaOfertas atual="estudantes" />

        <About whatsappMessage={WHATSAPP_COURSE_MESSAGES.criancas} />
        <ValueStack
          coreItems={coreItems}
          bonuses={bonusFormatado}
          totalNote={`Somando apenas os bônus, são ${formatarInteiroBRL(
            totalDosBonus("criancas"),
          )} que você leva sem pagar nada a mais.`}
        />
        <PricingCTA
          eyebrow="Um único pagamento e acesso vitalício aos 14 cursos."
          heading="Seu filho aprende hoje. A família inteira colhe os frutos amanhã."
          inclusions={null}
          checkoutUrl={checkout}
          anchorPrice={v.ancora}
          installments={v.parcelas}
          installmentPrice={v.parcela}
          cashPrice={v.aVista}
          campanha={preco.campanha}
        />
        <Guarantee />
        <Faq faqs={faqs} />
        <FinalCTA checkoutUrl={checkout} />
      </main>
      <Footer />
      <StickyMobileCTA
        label="Quero inscrever meu filho(a)"
        price={`${v.parcelas}x de ${formatarBRL(v.parcela)}`}
      />
    </>
  );
}
