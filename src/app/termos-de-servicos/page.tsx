import type { Metadata } from "next";
import Link from "next/link";
import LegalLayout from "@/components/LegalLayout";

export const metadata: Metadata = {
  alternates: { canonical: "/termos-de-servicos" },
  title: "Termos de Serviço - Amigo Violão",
  description:
    "Condições de uso do site e dos cursos online do Amigo Violão: cadastro, acesso, pagamento, propriedade intelectual e responsabilidades.",
};

export default function TermosDeServicosPage() {
  return (
    <LegalLayout title="Termos de Serviço" updatedAt="11 de dezembro de 2026">
      <p>
        Estes Termos de Serviço regulam o uso do site{" "}
        <a href="https://amigoviolao.com">amigoviolao.com</a> e a contratação
        dos cursos online oferecidos pelo <strong>Amigo Violão</strong>. Ao
        acessar o site ou adquirir um curso, você declara que leu, entendeu e
        concorda com estas condições. Se não concordar, por favor não utilize o
        site nem os nossos serviços.
      </p>

      <h2>1. Quem somos</h2>
      <p>
        O Amigo Violão é uma plataforma de cursos online de violão de
        responsabilidade de Ricardo Miranda de Novais, inscrito no CNPJ sob o nº
        51.747.455/0001-06, com endereço na Rua São João Evangelista, 295,
        Bairro São Pedro, Belo Horizonte/MG, CEP 30330-152. Contato:{" "}
        <a href="mailto:falarcom@amigoviolao.com">falarcom@amigoviolao.com</a> —
        WhatsApp (31) 9 9142-0455.
      </p>

      <h2>2. Serviços oferecidos</h2>
      <p>
        Oferecemos cursos de violão em formato de videoaulas e materiais
        complementares, acessados pela plataforma da <strong>Hotmart</strong>{" "}
        com o e-mail usado na compra. Os cursos têm caráter educacional e não garantem resultados
        específicos, que dependem também da dedicação e da prática de cada
        aluno.
      </p>

      <h2>3. Cadastro e conta de acesso</h2>
      <ul>
        <li>
          O acesso aos cursos é pessoal e intransferível, feito na Hotmart com o
          e-mail usado na compra e liberado após a confirmação do pagamento;
        </li>
        <li>
          Você é responsável por manter a confidencialidade dos seus dados de
          acesso e por todas as atividades realizadas na sua conta;
        </li>
        <li>
          O compartilhamento de login, senha ou conteúdo com terceiros é
          proibido e pode resultar no cancelamento do acesso, sem reembolso.
        </li>
      </ul>

      <h2>4. Compra, pagamento e acesso</h2>
      <ul>
        <li>
          As compras são processadas pela plataforma{" "}
          <strong>Hotmart</strong>, que oferece diferentes formas de pagamento;
        </li>
        <li>
          Após a confirmação do pagamento, o acesso ao curso é liberado
          conforme as condições informadas na página de venda;
        </li>
        <li>
          O acesso aos cursos é vitalício: não expira enquanto o curso
          estiver disponível na plataforma.
        </li>
      </ul>

      <h2>5. Garantia e cancelamento</h2>
      <p>
        Oferecemos uma garantia incondicional de 30 (trinta) dias. Dentro desse
        prazo, você pode solicitar o cancelamento e o reembolso integral pela
        própria Hotmart. As
        regras completas estão descritas na nossa{" "}
        <Link href="/politicas-de-cancelamento">Política de Cancelamento</Link>.
      </p>

      <h2>6. Propriedade intelectual</h2>
      <p>
        Todo o conteúdo disponibilizado — videoaulas, materiais em PDF,
        partituras, textos, marca, logotipo e identidade visual — é de
        propriedade do Amigo Violão ou de seus licenciadores e está protegido
        pela legislação de direitos autorais. É concedida a você uma licença
        pessoal, limitada e intransferível de uso do conteúdo, exclusivamente
        para fins de aprendizado próprio.
      </p>
      <p>
        <strong>Exceção da Formação de Professores:</strong> quem compra a
        Formação de Professores recebe também uma licença pessoal para usar o
        material do Amigo Violão em PDF com os próprios alunos — imprimir,
        entregar e enviar a eles e às suas famílias, em aulas particulares, em
        grupo, online ou na escola onde trabalha. Essa licença não inclui
        revender o material, publicá-lo na internet nem repassá-lo a outros
        professores.
      </p>
      <p>É expressamente proibido:</p>
      <ul>
        <li>
          Copiar, reproduzir, distribuir, vender, publicar ou compartilhar o
          conteúdo, no todo ou em parte;
        </li>
        <li>
          Gravar ou retransmitir as aulas por qualquer meio, ou baixá-las fora
          do aplicativo da Hotmart (o download para assistir sem internet é
          permitido dentro do app);
        </li>
        <li>
          Disponibilizar o acesso a terceiros ou utilizar o conteúdo para
          ministrar cursos próprios sem autorização por escrito.
        </li>
      </ul>

      <h2>7. Conduta do usuário</h2>
      <p>
        Ao utilizar o site e os cursos, você concorda em não praticar atos
        ilícitos, não violar direitos de terceiros, não tentar burlar
        mecanismos de segurança e não utilizar os serviços para finalidades
        diversas das previstas nestes Termos.
      </p>

      <h2>8. Suporte</h2>
      <p>
        O suporte aos alunos é prestado pelos canais oficiais do Amigo Violão,
        principalmente pelo e-mail{" "}
        <a href="mailto:falarcom@amigoviolao.com">falarcom@amigoviolao.com</a>.
      </p>

      <h2>9. Limitação de responsabilidade</h2>
      <p>
        O Amigo Violão empenha-se para manter o site e a plataforma disponíveis
        e funcionando corretamente, mas não garante disponibilidade
        ininterrupta, podendo haver instabilidades, manutenções ou
        interrupções. Não nos responsabilizamos por danos decorrentes do uso
        indevido do conteúdo, de falhas de conexão do usuário ou de fatores
        fora do nosso controle razoável.
      </p>

      <h2>10. Privacidade</h2>
      <p>
        O tratamento dos seus dados pessoais é regido pela nossa{" "}
        <Link href="/politica-de-privacidade">Política de Privacidade</Link>, que é
        parte integrante destes Termos.
      </p>

      <h2>11. Alterações dos Termos</h2>
      <p>
        Podemos alterar estes Termos de Serviço a qualquer momento. A versão
        vigente estará sempre publicada nesta página, com a data da última
        atualização. O uso continuado do site após alterações representa a sua
        concordância com os novos termos.
      </p>

      <h2>12. Legislação aplicável e foro</h2>
      <p>
        Estes Termos são regidos pelas leis da República Federativa do Brasil.
        Fica eleito o foro do domicílio do consumidor para dirimir eventuais
        controvérsias, conforme o Código de Defesa do Consumidor.
      </p>

      <h2>13. Contato</h2>
      <ul>
        <li>
          E-mail:{" "}
          <a href="mailto:falarcom@amigoviolao.com">falarcom@amigoviolao.com</a>
        </li>
        <li>WhatsApp: (31) 9 9142-0455</li>
      </ul>
    </LegalLayout>
  );
}
