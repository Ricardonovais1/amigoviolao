import Image from "next/image";
import Reveal from "../Reveal";

const defaultAudience = [
  "Para quem quer seus filhos tendo uma relação saudável e duradoura com a música;",
  "Para quem quer incentivar o violão sem traumatizar;",
  "Para quem quer que o tempo de tela de seus filhos seja de qualidade;",
  "Para crianças comuns, que não saibam nada de violão e queiram aprender;",
];

type WhoIsItForProps = {
  audience?: string[];
  /**
   * "Para quem não é": a auditoria do Muse pede as duas listas, para quem não
   * é o público desistir antes da compra (e não pedir reembolso depois).
   */
  notFor?: string[];
  image?: { src: string; alt: string; width: number; height: number };
};

export default function WhoIsItFor({
  audience = defaultAudience,
  notFor,
  image = {
    src: "/images/legacy/ilustracao-1.webp",
    alt: "Ilustração de material de estudo de violão",
    width: 640,
    height: 701,
  },
}: WhoIsItForProps) {
  return (
    <section className="bg-teal/15 py-16">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 md:grid-cols-2">
        <Reveal>
          <Image
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            className="mx-auto h-auto w-full max-w-xs"
          />
        </Reveal>

        <Reveal delay={100}>
          <h2 className="text-3xl font-extrabold text-primary">
            Para quem é o curso?
          </h2>
          <ol className="mt-6 space-y-3 text-foreground/80">
            {audience.map((item, i) => (
              <li key={i}>
                <span className="font-bold text-charcoal">{i + 1} - </span>
                {item}
              </li>
            ))}
          </ol>
          {notFor && notFor.length > 0 && (
            <>
              <h3 className="mt-8 text-xl font-extrabold text-charcoal">
                Para quem não é
              </h3>
              <ul className="mt-4 space-y-3 text-foreground/80">
                {notFor.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span aria-hidden="true" className="font-bold text-charcoal/60">
                      ✕
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </>
          )}
        </Reveal>
      </div>
    </section>
  );
}
