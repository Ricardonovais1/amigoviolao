import Image from "next/image";
import Reveal from "../Reveal";

/** Os 6 módulos do curso infantil. A ficha técnica de Crianças lista os mesmos nomes. */
export const modulosCriancas = [
  {
    title: "Músicas de cordas soltas",
    image:
      "/images/legacy/modulo-1-imagem-ilustrativa.webp",
  },
  {
    title: "Escrita gráfica",
    image:
      "/images/legacy/modulo-2-imagem-ilustrativa.webp",
  },
  {
    title: "Melodias lindas",
    image:
      "/images/legacy/modulo-3-imagem-ilustrativa.webp",
  },
  {
    title: "Músicas cifradas",
    image:
      "/images/legacy/modulo-5-imagem-ilustrativa.webp",
  },
  {
    title: "Solos de violão",
    image:
      "/images/legacy/modulo-6-imagem-ilustrativa.webp",
  },
  {
    title: "Técnica aplicada em músicas",
    image:
      "/images/legacy/modulo-4-imagem-ilustrativa.webp",
  },
];

type CourseModulesProps = {
  heading?: string;
  modules?: { title: string; image: string }[];
  columns?: 3 | 4;
  /**
   * Legenda com o título sob cada imagem. Desligue quando a arte do módulo já
   * traz o título escrito (Flamenco): a legenda só repetiria a imagem, e o
   * título continua acessível pelo `alt`.
   */
  captions?: boolean;
};

export default function CourseModules({
  heading = "Conteúdos do curso de violão para crianças:",
  modules = modulosCriancas,
  columns = 3,
  captions = true,
}: CourseModulesProps) {
  return (
    <section className="bg-cream py-16">
      <div className="mx-auto max-w-6xl px-6 text-center">
        <Reveal>
          <h2 className="text-2xl font-extrabold text-charcoal sm:text-3xl">
            {heading}
          </h2>
        </Reveal>

        <div
          className={`mt-10 grid gap-6 sm:grid-cols-2 ${
            columns === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"
          }`}
        >
          {modules.map((module, i) => (
            <Reveal key={module.title} delay={i * 60}>
              <div className="overflow-hidden rounded-xl bg-white shadow-sm">
                <div className="relative aspect-[5/3] w-full">
                  <Image
                    src={module.image}
                    alt={module.title}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>
                {captions && (
                  <p className="p-4 font-semibold text-charcoal">
                    {module.title}
                  </p>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
