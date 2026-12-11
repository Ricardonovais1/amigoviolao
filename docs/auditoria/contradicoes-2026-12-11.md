# Contradições no site — levantamento de 11/12/2026

Base: código de `origin/master` (o que está no ar), cruzado com a auditoria do
Muse de 11/12/2026. Cada linha diz o que o site afirma hoje e onde. Para cada
decisão, marque a alternativa ou corrija numa frase: a Fase 2 aplica a
resposta em todos os lugares listados de uma vez.

Legenda das alternativas: **A** / **B** como no relatório; "outra" = escreva.

---

## D01 — Certificado para Estudantes

| Onde | O que diz |
|---|---|
| Home, `src/components/WhyLearn.tsx:16` | "certificados a cada módulo concluído" |
| FAQ das 4 páginas de Estudantes, `src/components/sales/faqData.ts:25-27` (e 83, 140, 267) | "Não. A certificação de 45 horas existe na Formação de Professor" |

- [ ] A) Estudantes não têm certificado → tirar da home
- [ ] B) Há certificado por módulo → emissor, critério e como obter: ______

## D02 — Garantia: tipo e procedimento

| Onde | O que diz |
|---|---|
| Política, termos, cards de preço, `politicas-de-cancelamento/page.tsx`, `termos-de-servicos/page.tsx:77` | "garantia **incondicional** de 30 dias", "não é preciso justificar" |
| FAQ de Professores, `src/components/sales/paginas/PaginaProfessores.tsx:255` | "A garantia é **condicional**. Se você não gostar da qualidade do produto…" |
| Bloco de garantia das páginas, `src/components/sales/Guarantee.tsx:12` e FAQ do Flamenco `faqData.ts:293` | pedir o reembolso **dentro da própria plataforma** (Hotmart) |
| Política de cancelamento, `politicas-de-cancelamento/page.tsx:41-50` | **enviar e-mail** para falarcom@, resposta em até 72 h |

- Tipo: [ ] A) incondicional  [ ] B) condicional, condições: ______
- Procedimento único: [ ] pela Hotmart  [ ] por e-mail  [ ] os dois (qual é o principal?)
- Prazo: 30 dias hoje. A troca para 7 dias (com os planos novos) continua de pé? Data: ______

## D03 — Idade do curso infantil

| Onde | O que diz |
|---|---|
| Home, `src/components/AudienceStrip.tsx:5` | "Crianças de **5 a 12** anos" |
| Página Crianças, `src/components/sales/FeatureBadges.tsx:12` | "**A partir de 5** anos de idade" |
| FAQ Crianças, `faqData.ts:12` | "A partir de 5 anos **até adultos**" |

- [ ] A) 5 a 12 anos  [ ] B) a partir de 5, sem limite
- Supervisão de um adulto: ______  · Tamanho de violão por idade: ______

## D04 / D05 — Suporte, lives e mentorias

| Onde | O que diz |
|---|---|
| Home, `WhyLearn.tsx:26` | "Suporte por **WhatsApp**, comunidade e **lives ao vivo**" |
| Cards de Estudantes (`PricingCTA.tsx:11`, `ValueStack.tsx:10`, páginas) | só "Suporte da comunidade Amigo Violão" |
| FAQ Iniciantes e Clássico, `faqData.ts:95` e `:152` | "**mentorias** para que os alunos recebam **feedback personalizado**" |
| FAQ Clássico, `faqData.ts:186` | grupo secreto, feedback por e-mail ou grupo, "mentorias pelo **Zoom**, após se inscrever" |
| FAQ Clássico (garantia), `faqData.ts:166` | "suporte direto com o professor pelo Zoom" |
| Professores, `ProvicFeatures.tsx:17-18` e `PaginaProfessores.tsx:121` | "Mentoria para tirar dúvidas — suporte direto por WhatsApp e grupo" |
| Termos, `termos-de-servicos/page.tsx:116` | suporte "principalmente pelo e-mail" |

Para cada oferta, o que existe de verdade (canal, frequência, limite, se é pago à parte):
- Estudantes: comunidade ____ · WhatsApp ____ · lives ____ · mentoria/feedback ____ · Zoom ____
- Professores: comunidade ____ · WhatsApp ____ · mentorias ____

## D06 — Plataforma de acesso

| Onde | O que diz |
|---|---|
| FAQ Crianças `faqData.ts:17`, FAQ "Tem aplicativo?" (todas), Professores `PaginaProfessores.tsx:225` | aulas **na Hotmart**, app da Hotmart |
| FAQ Iniciantes/Clássico/Flamenco `faqData.ts:90, 147, 284` e Professores `PaginaProfessores.tsx:165` | "**plataforma do Amigo Violão**, com login e senha que serão enviados" |
| Termos `termos-de-servicos/page.tsx:37-46` | área de membros com login e senha enviados após a compra |

- [ ] A) Hotmart (Hotmart Club)  [ ] B) área própria  [ ] C) as duas → função de cada uma: ______

## D07 — Tempo de acesso

| Onde | O que diz |
|---|---|
| Todas as páginas e FAQs | "acesso **vitalício**" |
| Termos `termos-de-servicos/page.tsx:71` | "acesso concedido pelo período de **2 (dois) anos**" |
| Política `politicas-de-cancelamento/page.tsx:81` | "permanece ativo pelo período contratado" |

- [ ] A) vitalício nas duas ofertas  [ ] B) outro prazo: ______

## D08 — Download das aulas

| Onde | O que diz |
|---|---|
| FAQ "Tem aplicativo?" (todas as páginas), `faqData.ts:57` etc. | "dá inclusive para **baixar as aulas** e assistir sem internet" |
| Termos `termos-de-servicos/page.tsx:98` | "É expressamente **proibido** gravar, **baixar** ou retransmitir as aulas" |

- [ ] Permitido no app da Hotmart (offline, sem extrair o arquivo)  [ ] Proibido

## D09 — Licença dos PDFs para professores

| Onde | O que diz |
|---|---|
| FAQ Professores, `PaginaProfessores.tsx:245` | PDFs licenciados para usar nas suas aulas, imprimir, enviar a alunos e famílias |
| Termos `termos-de-servicos/page.tsx:89-101` | licença "**exclusivamente** para aprendizado próprio"; proibido usar o conteúdo "para ministrar cursos próprios sem autorização por escrito" |

- [ ] Confirmo a licença como está na página → os termos ganham a exceção da Formação
- [ ] Outra regra: ______

## D10 — Nome do produto

Checkout: **NAVE AMIGO VIOLÃO/CRIANÇAS**, /ESTUDANTES, /CLASSICO, /FLAMENCO,
/PROFESSORES (produto Hotmart `D16391337C`). No site, "Nave" aparece só no
`alt` da imagem do rodapé (`Footer.tsx:82`), sem explicação.

- [ ] A) Manter "NAVE AMIGO VIOLÃO" e explicar antes do botão de compra
- [ ] B) Renomear no Hotmart para: ______

## D11 — Upgrade de Estudantes para Professores

FAQ de Estudantes (`faqData.ts:27`) e de Professores (`PaginaProfessores.tsx:160`):
"faz o upgrade pagando **só a diferença**". Não há preço nem link em lugar nenhum
(a diferença hoje seria R$ 510).

- [ ] Existe → preço ______ link ______  [ ] Não existe → tirar a promessa

Bônus: **já estão unificados** nas 4 páginas de Estudantes (R$ 391 em todas,
conferido ao vivo hoje); o relatório viu R$ 341 em duas, mas isso já mudou.
Falta só a base dos valores (N15): sem venda avulsa, o valor declarado é frágil.

## Contagens (N07, N09, N10)

| Onde | O que diz |
|---|---|
| Home, `HowItWorks.tsx:173` | "Um acesso, **quatro caminhos**" (as abas são Crianças, Iniciantes, Avançar, Ensinar) |
| Páginas e FAQs | **3 trilhas, 14 cursos** |
| Home, `HowItWorks.tsx:46, 55, 72` | "Curso **MOVI**", "6 módulos", "**Harmonia e Improvisação**" — nenhum dos dois nomes está na lista dos 14 cursos |
| FAQ Clássico `faqData.ts:176` | "o programa de violão clássico possui **4 cursos**" (a trilha lista **5**, com o flamenco) |
| FAQ Professores `PaginaProfessores.tsx:205` | "**9 módulos**", média de 8 aulas de 5 min (a página mostra **8** módulos) |

- MOVI = qual dos 14? ______ · Harmonia e Improvisação existe? ______
- Clássico: 4 ou 5 cursos? ______ · PROVIC: 8 ou 9 módulos? ______

## Números sem data ou definição (N11–N13)

| Onde | O que diz |
|---|---|
| FAQ "Funciona mesmo?" (4 páginas) e faixa do topo | "Mais de **10 mil alunos**", "mais de **80 mil inscritos** no YouTube" |
| FAQ Professores `PaginaProfessores.tsx:185` | "aplicado por mais de **850 professores**" |
| Trilha Infantil `src/lib/ofertas.ts:211` | "aprovada por **centenas** de professores" |
| `/professores` | lista pública com 11 nomes |

- 10 mil = compradores? ativos? desde quando? ______ · 80 mil: número e data de hoje ______
- 850 = o quê, e como conversa com os 11 da lista? ______

## Outras frases a revisar

| Onde | O que diz | Problema |
|---|---|---|
| Eyebrow do preço nas 4 páginas de Estudantes (`PaginaCriancas.tsx:127`, `iniciantes/page.tsx:201`, `classico/page.tsx:236`, `flamenco/page.tsx:378`) | "Menos de um terço de uma mensalidade de aula particular" | Foi escrita com o preço de R$ 657. Com R$ 987 à vista, só fecha se comparar a parcela de R$ 102,08 com a mensalidade; do jeito que está, parece falso |
| FAQ Professores `PaginaProfessores.tsx:180` | "servem inclusive leigos ou para pais e mães que queiram… ensinar para seus filhos" | Mistura públicos: a mesma página manda pai/mãe para Estudantes (`:155`) |
| `src/lib/links.ts:1-2` (padrão do `FinalCTA` e do `PricingCTA`) | checkouts antigos `K46456415L` e `T4530896P` | Hoje nenhuma página usa o padrão, mas qualquer bloco novo sem `checkoutUrl` mandaria para oferta antiga. Remover na Fase 2 |

## Já resolvido na Fase 1 (branch `fase1-auditoria`)

- 404 em português, com caminhos por intenção (o status 404 já era real).
- Canonical própria em todas as páginas indexáveis.
- Sitemap sem `/quizzes` e `/quiz/*` (estavam no sitemap e com noindex ao mesmo tempo) e sem lastmod falso.
- Botão "Entrar em Contato" da home vai para `/contato`; H1 sem quebra no HTML.

Fica para decisão sua, sem pressa: `/links` (C04, aulas particulares) e
`/quizzes` (C05). As imagens da `/links` carregam normalmente (conferido ao
vivo); a do relatório pode ter sido falha momentânea.
