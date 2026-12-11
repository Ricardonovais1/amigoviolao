import type { Metadata } from "next";
import PaginaCriancas, { faqs, preco } from "@/components/sales/paginas/PaginaCriancas";

// A página inteira mora em PaginaCriancas: a oferta de quem baixa um material
// grátis (/pdf/...) usa a mesma página com outro preço. Aqui ficam só o que é
// desta rota pública: metadados e dados estruturados para o Google.

export const metadata: Metadata = {
  alternates: { canonical: "/cursos/criancas" },
  title: "Curso de Violão para Crianças - Amigo Violão",
  description:
    "Desperte o talento musical de seu filho com o violão. O melhor curso de violão para crianças do Brasil, com o professor Ricardo Novais.",
};

const courseJsonLd = {
  "@context": "https://schema.org",
  "@type": "Course",
  name: "Curso de Violão para Crianças",
  description:
    "Desperte o talento musical de seu filho com o violão. O melhor curso de violão para crianças do Brasil, com o professor Ricardo Novais.",
  url: "https://amigoviolao.com/cursos/criancas",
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
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: { "@type": "Answer", text: faq.answer },
  })),
};

export default function CursoParaCriancasPage() {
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
      <PaginaCriancas />
    </>
  );
}
