import { CONTEUDO as C, formatarDuracao as dur, somaConteudo } from "@/lib/ofertas";

export type FaqItem = { question: string; answer: string };

// Aulas e horas saem de CONTEUDO (contagem no Hotmart Club, 14/12/2026).
const infantilMaisMovi = somaConteudo(C.criancas, C.iniciantes);
const classico4 = somaConteudo(C.leitura, C.teoria, C.tecnica, C.pecas);

export const defaultFaqs: FaqItem[] = [
  {
    question: "Funciona mesmo?",
    answer:
      "Mais de 1.600 alunos já compraram os cursos do Amigo Violão, e o canal do Amigo Violão no YouTube passa de 80 mil inscritos (dezembro de 2026). O método não veio da teoria: foi desenvolvido em anos de aula com centenas de crianças e ajustado até funcionar com quem ainda não tem paciência para apostila. E se mesmo assim não funcionar para o seu filho, você tem 30 dias para pedir o reembolso integral.",
  },
  {
    question: "Este curso funciona para quais idades?",
    answer:
      "O curso Violão para Crianças foi feito para crianças de 5 a 12 anos. E o acesso inclui as três trilhas — Infantil, Iniciantes e Clássico —, então a partir dos 13 anos, e também o adulto que quiser aprender junto, segue pela Trilha Iniciantes, sem pagar nada a mais.",
  },
  {
    // D12 (Ricardo, 12/12/2026): uma compra atende a família toda.
    question: "Tenho mais de um filho. Preciso comprar um acesso para cada?",
    answer:
      "Não. Um acesso atende a família: os seus filhos estudam pela mesma conta da Hotmart, cada um no seu ritmo, e você pode aprender junto pela Trilha Iniciantes.",
  },
  {
    question: "As aulas são gravadas ou ao vivo?",
    answer:
      "As aulas são gravadas, dentro da plataforma da Hotmart, para assistir quando e quantas vezes quiser. Não há aulas ao vivo. As dúvidas são tiradas na comunidade de alunos e pelo WhatsApp, e você pode mandar pelo WhatsApp um vídeo do seu filho tocando: o Ricardo assiste e corrige.",
  },
  {
    question: "O que exatamente está incluído no acesso?",
    answer:
      "As 3 Trilhas completas, com 14 cursos entre elas: a Trilha Infantil (Violão para Crianças, Músicas Gospel, Melodias de guitarra e Jogos interativos), a Trilha Iniciantes (Violão para Iniciantes, Cifras facilitadas, Dicionário de Ritmos, Tópicos de violão popular e Universos Pentatônica) e a Trilha Clássico (Leitura musical, Teoria musical, Técnicas de violão, Peças de violão solo e Técnicas de violão flamenco). Mais os bônus, acesso vitalício e a comunidade de alunos.",
  },
  {
    // Ricardo, 14/12/2026: o Violão para Iniciantes (MOVI) é a continuação
    // direta do curso infantil, e a conta das aulas soma os dois.
    question: "Quantas aulas tem o curso?",
    answer: `O curso Violão para Crianças e a continuação direta dele, o Violão para Iniciantes, somam ${infantilMaisMovi.aulas} videoaulas, cerca de ${dur(infantilMaisMovi.segundos)} de aula. Além deles, o acesso traz os outros cursos das três trilhas.`,
  },
  {
    question: "O curso dá certificado?",
    answer:
      "Não. A certificação de 45 horas existe na Formação de Professor, que é voltada para quem vai dar aulas e inclui o método PROVIC e o VEM além destas três trilhas. Se você quiser a certificação depois, faz o upgrade pelo WhatsApp, pagando só a diferença entre os dois.",
  },
  {
    question: "Aqui em casa ninguém sabe nada. Funciona para nós?",
    answer:
      "Funciona: o curso foi pensado para famílias como a sua, e você não precisa saber tocar. De 5 a 7 anos, o ideal é um adulto sentar junto durante a aula. De 8 a 12, a maioria assiste sozinha, e o adulto ajuda a entrar na plataforma e confere a prática da semana. Isso depende da dinâmica de cada família e de cada criança.",
  },
  {
    // Ricardo, 14/12/2026. A mesma resposta está em PapelDosPais.tsx.
    question: "Quanto tempo meu filho precisa praticar?",
    answer:
      "A sugestão é de 10 a 15 minutos por dia, 5 vezes por semana: pouco tempo e muitos dias, uma rotina curta que a criança aguenta. É uma sugestão, não uma obrigação: o curso fica aberto 24 horas por dia, 7 dias por semana, e cada família encontra o seu ritmo.",
  },
  {
    // Ricardo, 14/12/2026. A mesma resposta está em PapelDosPais.tsx.
    question: "Qual violão devo comprar para o meu filho?",
    answer:
      "Até os 11 anos, violão 3/4. A partir dos 12, violão inteiro. Sempre com cordas de nylon, que são mais macias para os dedos.",
  },
  {
    question: "Online dá certo mesmo?",
    answer:
      'Com este método funciona. A maior dificuldade da grande parte dos professores de violão em ensinar online é que, ao tentar ensinar conteúdos muito desafiadores acabam sentindo falta de poder "segurar as mãos" dos alunos. Com conteúdos adequados isso não é um problema. Esta é a arte de ensinar violão, que é a marca do Amigo Violão.',
  },
  {
    question:
      "Qual diferença deste método para outros métodos de violão para crianças?",
    answer:
      "A diferença é que sabemos quão importante é ter um material desenvolvido especificamente para as crianças, e não apenas tratá-las com mais paciência. Aqui trabalhamos conteúdos realmente acessíveis, devido ao tempo, dedicação e amor investidos na didática do violão para os pequenos ao longo de muitos anos.",
  },
  {
    question: "E a garantia como funciona?",
    answer:
      "A garantia é incondicional: você tem 30 dias a partir da compra para pedir o reembolso integral, sem precisar justificar. O pedido é feito na própria Hotmart, na área de compras da sua conta, com o e-mail usado no pagamento. Se precisar de ajuda, é só escrever para falarcom@amigoviolao.com.",
  },
  {
    question: "Quanto tempo terei acesso ao curso?",
    answer: "Seu acesso é vitalício.",
  },
  {
    question: "Tem aplicativo para assistir às aulas?",
    answer:
      "Sim! O acesso às aulas é feito pela plataforma da Hotmart, que tem aplicativo gratuito para celular e tablet (Android e iOS). É só baixar o app da Hotmart, entrar com o e-mail usado na compra e todo o curso estará lá — dá inclusive para baixar as aulas dentro do app e assistir sem internet (o download fica só no aplicativo).",
  },
  {
    question: "É possível assistir pela TV?",
    answer:
      "Sim! Você pode assistir de três formas: abrindo a plataforma pelo navegador da sua smart TV, transmitindo do celular para a TV via Chromecast ou AirPlay pelo app da Hotmart, ou espelhando a tela do celular. Na tela grande fica muito mais fácil para a criança acompanhar as aulas enquanto segura o violão.",
  },
];

export const iniciantesFaqs: FaqItem[] = [
  {
    question: "Funciona mesmo?",
    answer:
      "Mais de 1.600 alunos já compraram os cursos do Amigo Violão, e o canal do Amigo Violão no YouTube passa de 80 mil inscritos (dezembro de 2026). O que muda aqui é a ordem das coisas: em vez de começar pelos acordes — onde a maior parte das pessoas trava e desiste — você passa antes por degraus que preparam a mão, o ouvido e a leitura. E você tem 30 dias de garantia para testar sem risco nenhum.",
  },
  {
    question: "Como saber se este curso é para meu nível?",
    answer:
      "O acesso inclui as três trilhas, então ele acompanha o seu nível em vez de você ter que escolher: a Trilha Iniciantes começa do zero, a Trilha Clássico leva você adiante quando os acordes já não bastarem, e a Trilha Infantil está lá se quiser ensinar seus filhos.",
  },
  {
    question: "O que exatamente está incluído no acesso?",
    answer:
      "As 3 Trilhas completas, com 14 cursos entre elas: a Trilha Iniciantes (Violão para Iniciantes, Cifras facilitadas, Dicionário de Ritmos, Tópicos de violão popular e Universos Pentatônica), a Trilha Clássico (Leitura musical, Teoria musical, Técnicas de violão, Peças de violão solo e Técnicas de violão flamenco) e a Trilha Infantil (Violão para Crianças, Músicas Gospel, Melodias de guitarra e Jogos interativos). Mais os bônus, acesso vitalício e a comunidade de alunos.",
  },
  {
    question: "O curso dá certificado?",
    answer:
      "Não. A certificação de 45 horas existe na Formação de Professor, voltada para quem vai dar aulas e que inclui o método PROVIC e o VEM além destas três trilhas. Se quiser a certificação depois, faz o upgrade pelo WhatsApp, pagando só a diferença entre os dois.",
  },
  {
    question: "Como é o acesso ao curso?",
    answer:
      "As aulas ficam na plataforma da Hotmart. Logo após a confirmação do pagamento você recebe o acesso no e-mail usado na compra e pode assistir pelo navegador ou pelo app da Hotmart.",
  },
  {
    question: "O que diferencia este curso de outros cursos de violão?",
    answer:
      "1 – Metodologia que funciona inclusive para crianças e alunos com mais dificuldades, usando recursos que preparam a musculatura, o entendimento musical e a coordenação motora, antes de chegar ao que outros métodos consideram “fácil”, que são os acordes e batidas. 2 – Suporte de verdade: a comunidade de alunos e o WhatsApp para tirar dúvidas, para ninguém ficar travado pelo fato do curso ser online. 3 – Cursos diferentes na plataforma para públicos diferentes. Crianças aprendem de um jeito diferente de adultos. E os objetivos de cada um são diferentes.",
  },
  {
    question: "Quantas aulas tem o curso?",
    answer: `O Violão para Iniciantes tem ${C.iniciantes.modulos} módulos, com ${C.iniciantes.aulas} videoaulas e cerca de ${dur(C.iniciantes.segundos)} de aula. Além dele, o acesso traz os outros cursos das três trilhas.`,
  },
  {
    question: "Este curso me levará a um nível avançado?",
    answer:
      "Este é o objetivo deste curso. Te ajudar com as melhores ferramentas e estratégias a chegar no melhor nível possível no violão.",
  },
  {
    question: "Por quanto tempo teremos acesso?",
    answer: "Acesso vitalício à plataforma.",
  },
  {
    question: "E a garantia como funciona?",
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
      "Sim! Você pode assistir de três formas: abrindo a plataforma pelo navegador da sua smart TV, transmitindo do celular para a TV via Chromecast ou AirPlay pelo app da Hotmart, ou espelhando a tela do celular. Na tela grande fica muito mais fácil acompanhar as aulas enquanto segura o violão.",
  },
];

export const classicoFaqs: FaqItem[] = [
  {
    question: "Funciona mesmo?",
    answer:
      "Mais de 1.600 alunos já compraram os cursos do Amigo Violão, e o canal do Amigo Violão no YouTube passa de 80 mil inscritos (dezembro de 2026). No violão clássico o resultado vem de tratar leitura, teoria, técnica e repertório como um percurso único, em vez de conteúdos soltos — que é exatamente onde a maioria empaca. E você tem 30 dias de garantia para conferir por conta própria.",
  },
  {
    question: "Este curso também funciona para quem é totalmente iniciante?",
    answer:
      "A Trilha Clássico é para quem já toca pelo menos os primeiros acordes. Mas o acesso inclui também a Trilha Iniciantes completa, que começa do zero — então mesmo quem está começando entra por aqui sem ficar travado.",
  },
  {
    question: "O que exatamente está incluído no acesso?",
    answer:
      "As 3 Trilhas completas, com 14 cursos entre elas: a Trilha Clássico (Leitura musical, Teoria musical, Técnicas de violão, Peças de violão solo e Técnicas de violão flamenco), a Trilha Iniciantes (Violão para Iniciantes, Cifras facilitadas, Dicionário de Ritmos, Tópicos de violão popular e Universos Pentatônica) e a Trilha Infantil (Violão para Crianças, Músicas Gospel, Melodias de guitarra e Jogos interativos). Mais os bônus, acesso vitalício e a comunidade de alunos.",
  },
  {
    question: "O curso dá certificado?",
    answer:
      "Não. A certificação de 45 horas existe na Formação de Professor, voltada para quem vai dar aulas e que inclui o método PROVIC e o VEM além destas três trilhas. Se quiser a certificação depois, faz o upgrade pelo WhatsApp, pagando só a diferença entre os dois.",
  },
  {
    question: "Como é o acesso ao curso?",
    answer:
      "As aulas ficam na plataforma da Hotmart. Logo após a confirmação do pagamento você recebe o acesso no e-mail usado na compra e pode assistir pelo navegador ou pelo app da Hotmart.",
  },
  {
    question: "O que diferencia este curso de outros cursos de violão?",
    answer:
      "1 – Metodologia que funciona inclusive para crianças e alunos com mais dificuldades, usando recursos que preparam a musculatura, o entendimento musical e a coordenação motora, antes de chegar ao que outros métodos consideram “fácil”, que são os acordes e batidas. 2 – Suporte de verdade: a comunidade de alunos e o WhatsApp para tirar dúvidas, para ninguém ficar travado pelo fato do curso ser online. 3 – Cursos diferentes na plataforma para públicos diferentes. Crianças aprendem de um jeito diferente de adultos. E os objetivos de cada um são diferentes.",
  },
  {
    question: "Este curso funciona para quem quer fazer curso superior de música?",
    answer:
      "O curso visa preparar você para ler músicas em uma partitura, habilidade esta necessária para se cursar a faculdade de música. Mas o curso é focado em introduzir o violão clássico. Para concorrer a uma vaga na universidade será necessário estudar outros tópicos que o INVIC não aborda.",
  },
  {
    question: "Por quanto tempo teremos acesso?",
    answer: "Acesso vitalício à plataforma.",
  },
  {
    question: "E a garantia como funciona?",
    answer:
      "A garantia é incondicional: você tem 30 dias a partir da compra para pedir o reembolso integral, sem precisar justificar. O pedido é feito na própria Hotmart, na área de compras da sua conta, com o e-mail usado no pagamento. Se precisar de ajuda, é só escrever para falarcom@amigoviolao.com.",
  },
  {
    question: "Quais conhecimentos prévios preciso ter?",
    answer:
      "Basta você tocar alguns acordes. O curso não é avançado, mas não aborda os primeiros passos. Com o pouco que souber e vontade de aprender, você já é um aluno apto.",
  },
  {
    question: "O curso é muito longo? São quantos módulos e aulas?",
    answer:
      `O programa de violão clássico tem 4 cursos, com ${classico4.aulas} videoaulas e cerca de ${dur(classico4.segundos)} de aula: Leitura musical (${C.leitura.modulos} módulos, ${C.leitura.aulas} videoaulas, ${dur(C.leitura.segundos)}), Teoria musical (${C.teoria.modulos} módulos, ${C.teoria.aulas} videoaulas, ${dur(C.teoria.segundos)}), Técnica (${C.tecnica.modulos} módulos, ${C.tecnica.aulas} videoaulas, ${dur(C.tecnica.segundos)}) e Repertório (${C.pecas.modulos} módulos, ${C.pecas.aulas} videoaulas, ${dur(C.pecas.segundos)}). Além deles, a trilha traz como extra o curso de Técnicas de violão flamenco, do professor Cleber Assumpção, com ${C.flamenco.aulas} videoaulas e ${dur(C.flamenco.segundos)}.`,
  },
  {
    question: "Quantas horas de estudo precisa por dia para ter resultados?",
    answer:
      "Se você estudar 30 min a 1 hora por dia, conseguirá evoluir rapidamente com a metodologia do INVIC. Importante salientar que muitas horas mal aproveitadas valem menos que alguns minutos bem estudados.",
  },
  {
    question: "Como é o suporte do INVIC?",
    answer:
      "Você entra na comunidade de alunos Amigo Violão, onde conversa com outros alunos e com o professor, e tem o WhatsApp para tirar as suas dúvidas.",
  },
  {
    question: "Tem aplicativo para assistir às aulas?",
    answer:
      "Sim! O acesso às aulas é feito pela plataforma da Hotmart, que tem aplicativo gratuito para celular e tablet (Android e iOS). É só baixar o app da Hotmart, entrar com o e-mail usado na compra e todo o curso estará lá — dá inclusive para baixar as aulas dentro do app e assistir sem internet (o download fica só no aplicativo).",
  },
  {
    question: "É possível assistir pela TV?",
    answer:
      "Sim! Você pode assistir de três formas: abrindo a plataforma pelo navegador da sua smart TV, transmitindo do celular para a TV via Chromecast ou AirPlay pelo app da Hotmart, ou espelhando a tela do celular. Na tela grande fica muito mais fácil acompanhar as aulas enquanto segura o violão.",
  },
];

export const flamencoFaqs: FaqItem[] = [
  {
    question: "Funciona mesmo?",
    answer:
      "Mais de 1.600 alunos já compraram os cursos do Amigo Violão, e o canal do Amigo Violão no YouTube passa de 80 mil inscritos (dezembro de 2026). No flamenco o resultado vem de estudar cada técnica devagar e com precisão, sincronizando as duas mãos — é daí que sai a velocidade, e é assim que o professor Cleber Assumpção conduz o curso inteiro. E você tem 30 dias de garantia para conferir por conta própria.",
  },
  {
    question: "Preciso já tocar violão para fazer este curso?",
    answer:
      "Sim, o curso é para quem já toca. Nas palavras do professor Cleber, o mínimo é ter uma base mecânica no instrumento — não precisa ser nada avançado, quem já está iniciado no violão aproveita bem. E o acesso inclui também a Trilha Iniciantes completa, que começa do zero, então quem ainda está nos primeiros acordes começa por lá e chega ao flamenco no seu tempo.",
  },
  {
    question: "Preciso de um violão flamenco para fazer o curso?",
    answer:
      "Não. Resposta do próprio professor: não precisa de um violão flamenco específico — dá para fazer o curso inteiro com um violão de náilon comum, sem o menor problema.",
  },
  {
    question: "Preciso instalar golpeador no meu violão?",
    answer:
      "No primeiro momento, não. O golpeador (a película que protege o tampo) é interessante para o violão não se danificar com os golpes, mas isso não acontece logo de cara: dá para começar sem ele e pensar em instalar mais para a frente, conforme você for tocando mais percussão.",
  },
  {
    question: "Preciso de unha comprida na mão direita?",
    answer:
      "Não tão comprida quanto se imagina — ao contrário do que o pessoal pensa, a maioria dos guitarristas flamencos não usa unha longa. Como no erudito, é uma escolha bem pessoal. Para os rasgueos o que importa é a unha ter uma base firme: endurecer a unha costuma resolver, e em casos específicos vale o mesmo reforço que se usa no violão popular (gel, acrílica). Não há nada de extremamente específico: é o cuidado normal com as unhas que todo violonista precisa ter.",
  },
  {
    question: "Serve para quem toca guitarra, violão de aço ou violão de sete cordas?",
    answer:
      "Serve para qualquer um que queira ampliar as ferramentas que tem no instrumento. Não é um curso específico de guitarra elétrica, mas o conteúdo rítmico se aproveita muito bem na guitarra, no violão de aço e no de sete cordas. No sete cordas, aliás, a aplicação é ainda mais direta: o trabalho de polegar e o toque alternado ajudam bastante.",
  },
  {
    question: "Eu toco violão clássico ou popular. Estudar flamenco não vai estragar a minha técnica?",
    answer:
      "Não — é o contrário. Quanto mais técnicas de gêneros diferentes você desenvolve, maior o seu domínio do instrumento e a paleta de cores que pode usar na sua própria música, em qualquer estilo. Rasgueos, picado e o trabalho de polegar exercitam movimentos que o violão clássico e o brasileiro quase não pedem, e essa independência volta para tudo o que você já toca.",
  },
  {
    question: "O que vou aprender no curso de Técnicas de Violão Flamenco?",
    answer:
      "São 8 módulos e 54 videoaulas, cerca de 5h30 de vídeo, além da abertura e da aula sobre o violão e as principais posturas. Os módulos são: rasgueos; golpes; arpejos; polegar; alzapúa; trêmolo; picado; e uma introdução aos ritmos (palos) flamencos. Cada módulo traz as considerações do professor, os exercícios em ordem e um estudo para aplicar a técnica.",
  },
  {
    question: "Quais ritmos (palos) flamencos o curso trabalha?",
    answer:
      "O último módulo apresenta oito palos, um por aula: tangos, tientos, sevillanas, fandangos de Huelva, alegrías, bulerías, soleá por bulerías e soleá. A rumba não está nesse módulo, mas aparece antes: o professor passa a levada de rumba dentro do módulo de golpes. E alguns estudos de técnica já são escritos sobre esses compassos — o de arpejos, por exemplo, vem em alegrías e em soleá por bulerías.",
  },
  {
    question: "O curso é focado em técnica ou ensina músicas?",
    answer:
      "É um curso de técnica, e o professor é direto nisso: os estudos foram criados para desenvolver a técnica, não para trabalhar composições. Eles funcionam como pequenas peças e servem de base para o aluno criar as suas, mas o foco não é repertório. Repertório pronto está em outros cursos da mesma trilha, como o de Peças de violão solo, que vem junto no mesmo acesso.",
  },
  {
    question: "Tem material de apoio para baixar?",
    answer:
      "Sim. Todo o conteúdo escrito do curso — os exercícios e os estudos de cada módulo — está em PDF para você baixar, imprimir e estudar com o violão na mão, longe da tela.",
  },
  {
    question: "Quem é o professor?",
    answer:
      "Cleber Assumpção, violonista e guitarrista de família de músicos, professor há cerca de 30 anos. É bacharel em violão pela FAMUSC, em Pindamonhangaba, e teve aulas particulares com Henrique Pinto (violão erudito) e Fernando Corrêa (guitarra jazz); no flamenco, estudou com Fernando de La Rua e com Flávio Rodrigues. Acompanha grupos de dança flamenca em São Paulo, Taubaté e São José dos Campos. Chegou ao Amigo Violão como aluno do PROVIC e hoje assina o curso de técnica flamenca da plataforma.",
  },
  {
    question: "O que exatamente está incluído no acesso?",
    answer:
      "As 3 Trilhas completas, com 14 cursos entre elas: a Trilha Clássico (Leitura musical, Teoria musical, Técnicas de violão, Peças de violão solo e Técnicas de violão flamenco), a Trilha Iniciantes (Violão para Iniciantes, Cifras facilitadas, Dicionário de Ritmos, Tópicos de violão popular e Universos Pentatônica) e a Trilha Infantil (Violão para Crianças, Músicas Gospel, Melodias de guitarra e Jogos interativos). Mais os bônus, acesso vitalício e a comunidade de alunos.",
  },
  {
    question: "O curso dá certificado?",
    answer:
      "Não. A certificação de 45 horas existe na Formação de Professor, voltada para quem vai dar aulas e que inclui o método PROVIC e o VEM além destas três trilhas. Se quiser a certificação depois, faz o upgrade pelo WhatsApp, pagando só a diferença entre os dois.",
  },
  {
    question: "Quanto tempo leva para estudar todo o conteúdo?",
    answer:
      "O curso é denso: há material para um a dois anos de estudo dedicado. Não é um conteúdo para maratonar, e sim para voltar a ele conforme a sua técnica amadurece — por isso o acesso é vitalício.",
  },
  {
    question: "Quantas horas de estudo precisa por dia para ter resultados?",
    answer:
      "De 30 minutos a 1 hora por dia — padrão que o próprio professor Cleber confirma como o ideal para este curso. O que conta é a qualidade: estudar lento, com atenção ao som e ao movimento de cada nota. Muitas horas mal aproveitadas valem menos que alguns minutos bem estudados.",
  },
  {
    question: "Como é o acesso ao curso?",
    answer:
      "As aulas ficam na plataforma da Hotmart. Logo após a confirmação do pagamento você recebe o acesso no e-mail usado na compra e pode assistir pelo navegador ou pelo app da Hotmart.",
  },
  {
    question: "Por quanto tempo teremos acesso?",
    answer: "Acesso vitalício à plataforma.",
  },
  {
    question: "E a garantia como funciona?",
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
      "Sim! Você pode assistir de três formas: abrindo a plataforma pelo navegador da sua smart TV, transmitindo do celular para a TV via Chromecast ou AirPlay pelo app da Hotmart, ou espelhando a tela do celular. Na tela grande fica muito mais fácil acompanhar as aulas enquanto segura o violão.",
  },
];
