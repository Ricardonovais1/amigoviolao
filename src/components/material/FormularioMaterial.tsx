"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

// Posta na Lambda lambda/material/handler.py (Function URL), que guarda a chave
// da Brevo: cadastra o e-mail com o perfil e manda o PDF por e-mail. A chave
// não pode vir para cá — no export estático ela ficaria pública.
const ENDPOINT = process.env.NEXT_PUBLIC_MATERIAL_ENDPOINT;

type Perfil = "aluno" | "professor";

/**
 * O pedido do PDF em um passo: o e-mail e um dos dois botões. O botão que a
 * pessoa aperta JÁ é a resposta «aluno ou professor» — sem rádio e sem um
 * terceiro botão de enviar.
 *
 * Se a Lambda falhar (ou demorar), a pessoa segue mesmo assim para a página
 * de obrigado, onde o PDF está para baixar: ela fez a parte dela.
 */
export default function FormularioMaterial({ slug }: { slug: string }) {
  const router = useRouter();
  const [enviando, setEnviando] = useState<Perfil | null>(null);
  const [erro, setErro] = useState("");
  const formRef = useRef<HTMLFormElement>(null);

  async function pedir(perfil: Perfil) {
    const form = formRef.current;
    if (!form) return;
    if (!form.reportValidity()) return;
    const dados = new FormData(form);
    const email = String(dados.get("email") || "").trim();
    setErro("");
    setEnviando(perfil);

    if (ENDPOINT) {
      const controle = new AbortController();
      const limite = window.setTimeout(() => controle.abort(), 8000);
      try {
        await fetch(ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, perfil, material: slug, website: dados.get("website") }),
          signal: controle.signal,
        });
      } catch {
        // segue: o PDF está na página de obrigado
      } finally {
        window.clearTimeout(limite);
      }
    }

    window.fbq?.("track", "Lead", { content_name: slug, perfil });
    router.push(`/pdf/${slug}/${perfil === "professor" ? "professores" : "criancas"}`);
  }

  const botao =
    "flex w-full flex-col items-center justify-center rounded-2xl px-5 py-4 text-center font-extrabold text-white shadow-buy transition-[transform,box-shadow,background-color] duration-150 ease-snappy hoverable:-translate-y-0.5 active:scale-[0.97] disabled:opacity-60";

  return (
    <form
      ref={formRef}
      onSubmit={(e) => {
        e.preventDefault();
        setErro("Escolha uma das opções abaixo: aluno ou professor.");
      }}
      className="space-y-4"
    >
      <div>
        <label htmlFor="email" className="mb-1.5 block text-sm font-semibold text-charcoal">
          Seu melhor e-mail
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          maxLength={200}
          autoComplete="email"
          placeholder="voce@email.com"
          className="w-full rounded-xl border border-black/15 bg-white px-4 py-3.5 text-base outline-none transition-colors focus:border-primary"
        />
      </div>

      {/* Campo isca: invisível para pessoas, preenchido por bots. */}
      <div className="absolute left-[-9999px]" aria-hidden="true">
        <label htmlFor="website">Não preencha este campo</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <p className="pt-1 text-sm font-semibold text-charcoal">Para quem é o PDF?</p>
      <div className="grid gap-3 sm:grid-cols-2">
        <button
          type="button"
          disabled={enviando !== null}
          onClick={() => pedir("aluno")}
          className={`${botao} bg-primary hoverable:bg-primary-dark`}
        >
          <span className="text-lg">{enviando === "aluno" ? "Enviando..." : "Sou aluno"}</span>
          <span className="text-xs font-semibold text-white/85">ou pai/mãe de aluno</span>
        </button>
        <button
          type="button"
          disabled={enviando !== null}
          onClick={() => pedir("professor")}
          className={`${botao} bg-charcoal hoverable:bg-dark`}
        >
          <span className="text-lg">{enviando === "professor" ? "Enviando..." : "Sou professor"}</span>
          <span className="text-xs font-semibold text-white/85">de violão ou de música</span>
        </button>
      </div>

      {erro && <p className="text-sm font-medium text-primary">{erro}</p>}

      <p className="text-xs leading-relaxed text-charcoal/70">
        O PDF abre na hora e chega também no seu e-mail. Ao pedir, você aceita
        receber dicas de violão e novidades do Amigo Violão — dá para sair da
        lista quando quiser. Veja a{" "}
        <Link href="/politica-de-privacidade" className="underline underline-offset-2">
          política de privacidade
        </Link>
        .
      </p>
    </form>
  );
}
