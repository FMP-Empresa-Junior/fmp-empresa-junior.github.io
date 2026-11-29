/* =========================================================
   Conteúdo editável do site.
   Tudo aqui é TEXTO DE EXEMPLO: troque pelos dados reais da empresa júnior.
   ========================================================= */

window.SITE = {
  nome: "FMP Empresa Júnior",
  email: "consultoriajunior@fmpsc.edu.br",
  whatsapp: "",                        // só números com DDI e DDD, ex.: "5531999999999". Vazio = esconde o botão.
  redes: {                             // redes sociais: URL completa de cada perfil. Vazio = a rede não aparece.
    instagram: "https://www.instagram.com/empresajrfmp/",
    youtube: "",                       // ex.: "https://www.youtube.com/@seucanal"
    linkedin: ""                       // ex.: "https://www.linkedin.com/company/suapagina"
  },
  endereco: "Rua João Pereira dos Santos, nº 99, Ponte do Imaruim, Palhoça - SC, CEP 88130-475",                        // endereço completo da empresa júnior (rua, número, bairro, cidade-UF); preenchido = aparece em "Dados de contato" e vira o mapa do Google
  telefone: "(49) 99152-8095",                        // ex.: "(48) 3000-0000"; vazio = não aparece
  politicaPrivacidade: "Usamos o nome, o e-mail, o telefone (opcional), a empresa (opcional) e a mensagem que você informa no formulário de contato apenas para responder a você e, se for o caso, preparar uma proposta de consultoria. Esses dados são de uso interno da FMP Empresa Júnior e não são vendidos nem compartilhados para fins de marketing. Para pedir acesso, correção ou exclusão dos seus dados, ou para retirar o seu consentimento, escreva para {email}.",  // aparece no pop-up do formulário e em politica-privacidade.html; {email} vira o e-mail do site
  formulario: {                        // como o formulário de contato envia a mensagem:
    modo: "appscript",                 //   "prototipo" = só simula (NADA é enviado; mostra um aviso no formulário). Use para demonstrar à equipe.
                                       //   "mailto"    = abre o e-mail do visitante (comportamento antigo; sem confirmação real)
                                       //   "appscript" = envio real: Google Apps Script grava na planilha "Leads" e cria o lead no Odoo
                                       //                 (código em appscript-leads/Codigo.gs; precisa do endpoint abaixo)
    endpoint: "https://script.google.com/macros/s/AKfycbyDoQiolStyWMNL5GgkBzIGUK8exbU7xEcSeaze01ZBw9zIRT9UH1jyg6hoF_6YKh3Qvg/exec",  // URL da implantação do Apps Script (termina em /exec). Vazio = envio não configurado.
    origem: "Site FMP Empresa Júnior", // vai na coluna "Origem" da planilha (o Apps Script só aceita origens da lista dele)
    turnstileSiteKey: "0x4AAAAAAGX1-A9mRnM98Rvd"  // verificação anti-robô da Cloudflare (chave PÚBLICA; a secreta fica só no Apps Script).
                                       //   Vazio = sem verificação. Em localhost/127.0.0.1 o site usa a chave de teste da Cloudflare.
  },
  heroVisual: true,                   // ilustração animada sob os botões da página inicial. false = desliga (reversível).
  heroImagem: "",                    // imagem da faixa azul da página inicial, ex.: "assets/hero.jpg". Vazio = sem imagem.
  heroImagemAlt: ""                    // descrição da imagem para leitores de tela
};

/* Missão, visão e valores: transcritos de https://fmpsc.edu.br/empresa-jr/ (lido em 07/11/2026).
   História: a página não tem essa seção. Cole o texto em "historia" (parágrafos separados por linha em branco);
   enquanto estiver vazio, a seção não aparece no site. */
window.SOBRE = {
  /* "Quem somos": texto definido pela empresa júnior em 07/11/2026 (não vem da página da FMP). */
  quemSomos: "Somos uma empresa de consultoria de soluções para gestão. Reunimos estudantes da Faculdade Municipal de Palhoça que trabalham de forma integrada na construção de soluções para atender o empresariado local de Palhoça e da Grande Florianópolis, com o objetivo de apoiar o desenvolvimento da gestão local.",
  cursos: [
    "Administração",
    "Tecnologia em Processos Gerenciais"
  ],
  missao: "Transformar desafios empresariais em oportunidades de aprendizado por meio de consultorias feitas por estudantes de Administração voltadas às empresas do Município de Palhoça e região, aliando os conhecimentos adquiridos em sala de aula com a prática do mercado.",
  visao: "Ser referência em inovação e transformação no desenvolvimento de soluções que atendam às necessidades locais e regionais, contribuindo para o crescimento sustentável da comunidade e do futuro profissional de nossos membros.",
  valores: [
    "Transparência",
    "Comprometimento",
    "Sinergia",
    "Altruísmo",
    "Maturidade frente aos desafios",
    "Gestão Participativa"
  ],
  historia: ""
};

/* Soluções (antes "serviços"): textos validados em portfolio_servicos_consultoria.md ("textos validados para o site"). */
window.SOLUCOES = [
  {
    id: "processos",
    nome: "Gestão por Processos",
    subtitulo: "Simplifique seus processos, atinja resultados.",
    texto: "Ajudamos sua empresa a mapear, redesenhar e padronizar processos, reduzindo retrabalho, melhorando prazos e dando clareza para o time. Atuamos do diagnóstico à implementação, sempre de forma prática e colaborativa.",
    cta: "Quer conversar sobre seus processos?"
  },
  {
    id: "marketing",
    nome: "Gestão de Marketing",
    subtitulo: "Conecte o cliente à sua marca.",
    texto: "A gente apoia sua empresa a planejar, organizar e executar ações de marketing com foco em resultado, alinhando mensagem, canais e métricas.",
    cta: "Vamos pensar estratégias que tragam clientes de verdade para o seu negócio?"
  },
  {
    id: "financeira",
    nome: "Gestão Financeira",
    subtitulo: "Tenha previsibilidade para crescer de forma segura e sustentável.",
    texto: "Damos suporte para organizar fluxo de caixa, custos e indicadores financeiros, trazendo clareza para suas decisões e segurança para investir.",
    cta: "Quer conversar sobre a saúde financeira do seu negócio?"
  },
  {
    id: "projetos",
    nome: "Gestão de Projetos",
    subtitulo: "Transforme ideias em entregas concretas.",
    texto: "Nós te ajudamos a planejar, organizar e acompanhar seus projetos, garantindo clareza, prazo e integração entre todos os envolvidos.",
    cta: "Quer conversar sobre seus projetos?"
  },
  {
    id: "estrategia",
    nome: "Gestão Estratégica",
    subtitulo: "Da estratégia ao dia a dia, tire os planos do papel e os transforme em realidade.",
    texto: "Apoiamos sua empresa em todas as etapas da gestão estratégica, desde o diagnóstico do negócio e a definição dos caminhos para o futuro até a transformação da estratégia em ações concretas. Desenvolvemos o planejamento estratégico, desdobramos as diretrizes em iniciativas e projetos, acompanhamos indicadores e resultados e promovemos revisões para manter sua empresa alinhada aos objetivos e preparada para novos desafios.",
    cta: "Vamos construir juntos o próximo capítulo da sua empresa?"
  }
];

window.PROJETOS = [
  {
    titulo: "Diagnóstico de fluxo de caixa",
    area: "Gestão Financeira",
    cliente: "Empresa de streaming de voz na web",
    texto: "Confronto entre lançamentos e extratos para separar gastos pessoais e da empresa.",
    resultado: "Plano de contas, fluxo de caixa e dashboard de entradas e saídas realizados."
  }
];

/* Equipe: nome e "Sobre mim" vindos de "Cadastro para o site (respostas).xlsx" (sem e-mail).
   Nomes mostrados só com primeiro e último nome (pedido de 07/11/2026). O arquivo da foto não muda.
   diretoria: definida pela empresa júnior em 07/11/2026. Vazio = aparece na seção "Equipe" (membros).
         Uma diretoria sem ninguém aparece como "A definir".
   foto: nome do arquivo dentro de assets/equipe/, com extensão (ex.: "ana-luise-de-abreu.jpg").
         Vazio = aparecem as iniciais. */
window.DIRETORIAS = ["Presidência", "Diretoria Financeira", "Diretoria Administrativa", "Diretoria de Recursos Humanos", "Diretoria de Marketing", "Diretoria de Projetos"];

/* Aparece na página Equipe depois da seção "Equipe" (membros). O membro usa este mesmo nome no campo "diretoria". */
window.COORDENACAO = "Professor coordenador";

window.EQUIPE = [
  {
    nome: "Ana Abreu",
    diretoria: "Diretoria Financeira",  // definido em 07/11/2026
    foto: "ana-luise-de-abreu.jpg",
    sobre: "Graduanda da quinta fase em Administração pela FMP e Diretora Financeira na Consultoria Júnior FMP, responsável pela gestão de custos, planejamento orçamentário e demonstrações financeiras da entidade. Movida por organização, análise de dados e melhoria contínua de processos, busco gerar impacto positivo através da eficiência na gestão de recursos."
  },
  {
    nome: "Dâmaris Silva",
    diretoria: "",  // definido em 07/11/2026
    foto: "damaris-amorim-silva.jpg",
    sobre: "Acadêmica de Administração em busca de oportunidades para aplicar e expandir conhecimentos. Perfil multitarefas, com visão estratégica, foco em resultados e determinação como marca registrada."
  },
  {
    nome: "Daniele Mitkus",
    diretoria: "",  // definido em 07/11/2026
    foto: "daniele-mitkus.jpg",
    sobre: "Sou estudante de Administração e profissional de Social Media, com experiência em criação e planejamento de conteúdo para redes sociais. Tenho habilidades em comunicação digital, uso de Inteligência Artificial como suporte para o desenvolvimento de atividades, organização e atendimento ao público, além de estar sempre me atualizando por meio de cursos na área de marketing e criação de conteúdo."
  },
  {
    nome: "Giselli Maciel",
    diretoria: "",  // definido em 07/11/2026
    foto: "giselli-maciel.jpg",
    sobre: "Meu nome é Gisell iMaciel tenho 47 anos ,  estou na primeira fase de Processos Gerenciais, tenho vasta experiência na área administrativa e financeira,  estou na Empresa Junior no setor de Gestão de Pessoas venho para agregar e aprender."
  },
  {
    nome: "Jheniffer Souza",
    diretoria: "Presidência",  // definido em 07/11/2026
    foto: "jheniffer-souza.jpg",
    sobre: "Jheniffer Souza é acadêmica da 5ª fase do curso de Administração da Faculdade Municipal de Palhoça (FMP). Atualmente, é presidente da FMP Empresa Júnior e representante discente do curso de Administração na Comissão Própria de Avaliação (CPA). Possui habilidades em liderança, organização, planejamento, comunicação e trabalho em equipe, buscando transformar ideias em ações e contribuir ativamente para o desenvolvimento de projetos e pessoas."
  },
  {
    nome: "Kailany Gonçalves",
    diretoria: "",  // definido em 07/11/2026
    foto: "kailany-eduarda-da-silva-goncalves.jpg",
    sobre: "Tenho facilidade para aprender e gosto de desafios e quero aprofundar meus conhecimentos e com isso, ajudar a melhorar os processos das empresas."
  },
  {
    nome: "Karine Faria",
    diretoria: "",  // definido em 07/11/2026
    foto: "karine-kamila-da-silva-faria.jpg",
    sobre: "Oi, pessoal! Prazer, sou aluna da 2ª fase do curso de Tecnologia em Processos Gerenciais (TPG) da FMP, tenho 31 anos e faço parte do setor de Projetos da Empresa Júnior.\n\nSou formada em Design de Moda e trago comigo experiências nas áreas administrativa, de atendimento e organização de processos. Ao longo da minha trajetória, desenvolvi habilidades como comunicação, trabalho em equipe, resolução de problemas e atenção aos detalhes.\n\nAgora, busco ampliar meus conhecimentos em gestão, compartilhar experiências e contribuir com ideias e projetos que conectem a teoria à prática. Estou feliz em fazer parte dessa jornada de aprendizado e crescimento!"
  },
  {
    nome: "Leonardo Chaves",
    diretoria: "Professor coordenador",  // definido em 07/11/2026
    foto: "leonardo-correa-chaves.jpg",
    sobre: "Profissional com formação nas áreas de Gestão e Tecnologia, atuando como consultor de organizações públicas e privadas. Sua atuação é voltada à estruturação de operações, buscando aprimorar a capacidade das organizações de responder ao ambiente em que estão inseridas e, ao mesmo tempo, proporcionar melhores condições e experiências para aqueles que executam essas operações."
  },
  {
    nome: "Lucélia Madruga",
    diretoria: "",  // definido em 07/11/2026
    foto: "lucelia-cristine-madruga.jpg",
    sobre: "Estou estudando Administração e fazendo curso de projetos online , trabalho autonoma"
  },
  {
    nome: "Luciene Sousa",
    diretoria: "",  // definido em 07/11/2026
    foto: "luciene-oliveira-de-sousa.jpg",
    sobre: "Atualmente estou na terceira fase de Processos Gerencias, tenho 28 anos e sou estagiária no setor de contratos em uma empresa de Geoprocessamento. Possuo experiencia na área de assistente administrativo e setores relacionados e estou buscando mais conhecimento na área de marketing."
  },
  {
    nome: "Luiza Correia",
    diretoria: "Diretoria Administrativa",  // definido em 07/11/2026
    foto: "luiza-carolina-macario-correia.jpg",
    sobre: "Tenho 29 anos, sou mãe e esposa, trabalhei quase 5 anos com telemarketing, trabalhei como garçonete nos verões, também fui auxiliar de escritório de uma revenda de gás e água, e hoje sou diarista autônoma, tenho formação completa em técnica de RH, graduação e pós graduação incompleta em sociologia e filosofia, hoje estou na 5ª fase de ADM na FM, entrei pra consultoria júnior tem uns 3 meses, e assumi a diretoria administrativa."
  },
  {
    nome: "Marcus Morroni",
    diretoria: "",  // definido em 07/11/2026
    foto: "marcus-barbosa-morroni.jpg",
    sobre: "Sou uma pessoal que gosta de trabalhar em grupos, sempre brincalhão e pro ativo"
  },
  {
    nome: "Neja Rocha",
    diretoria: "",  // definido em 07/11/2026
    foto: "neja-rocha.jpg",
    sobre: "Me chamo Neja e atualmente estou na 3° fase de TPG, experiência em atendimento ao cliente e telemarketing. Disposta a colocar em prática a teoria adquirida no curso."
  },
  {
    nome: "Paola Oliveira",
    diretoria: "",  // definido em 07/11/2026
    foto: "paola-de-oliveira.jpg",
    sobre: "Olá! Meu nome é Paola e estou construindo minha trajetória profissional na área administrativa. Sou uma pessoa dedicada, organizada e comprometida com o aprendizado e o desenvolvimento de novas habilidades. Atualmente sou colaboradora da Empresa Júnior como iniciante na área administrativa e paralelo estou cursando bacharel em administração. Uma fase com muitas oportunidades de conhecimento."
  },
  {
    nome: "Régys Rocha",
    diretoria: "Diretoria de Marketing",  // definido em 07/11/2026
    foto: "regys-barbeira-rocha.jpg",
    sobre: "(Diretor de marketing)\n\nDiretor de Marketing e acadêmico de Processos Gerenciais (3ª fase). Sou focado em processos, dados e tecnologia. Tenho como objetivo o aprendizado constante para agregar valor e contribuir ativamente com as demandas da área."
  },
  {
    nome: "Tainá Rosa",
    diretoria: "",  // definido em 07/11/2026
    foto: "taina-da-rosa.jpg",
    sobre: "Tenho mais de 8 anos de experiência na área de marketing atuando em agências e empresas privadas. Atualmente atuo na gestão de marketing e administrativa de uma grande franquia."
  },
  {
    nome: "Tainara Silva",
    diretoria: "",  // definido em 07/11/2026
    foto: "tainara-dos-santos-da-silva.jpg",
    sobre: "Sou estudante da Faculdade Municipal de Palhoça e integrante do setor de Projetos da Empresa Júnior. Tenho conhecimentos em rotinas administrativas, organização de processos, gestão de documentos, atendimento e áreas de Recursos Humanos e Financeiro. Destaco-me pela organização, proatividade, comunicação e facilidade de aprendizagem. Busco aplicar meus conhecimentos na prática, desenvolver soluções estratégicas e contribuir para a criação de projetos que gerem valor e resultados positivos para empresas e para a comunidade."
  },
  {
    nome: "Tânia Sabel",
    diretoria: "",  // definido em 07/11/2026
    foto: "tania-ferreira-cavalheiro-dos-santos-sabel.jpg",
    sobre: "Gestão de  Projetos e  Frente de Tecnologia"
  },
  {
    nome: "Thuane Souza",
    diretoria: "Diretoria de Recursos Humanos",  // definido em 07/11/2026
    foto: "thuane-jacques-de-souza.jpg",
    sobre: "Graduanda da quinta fase de Administração, com interesse no desenvolvimento de pessoas, gestão de talentos e fortalecimento da cultura organizacional. A atuação na Empresa Júnior como gerente de RH proporciona uma vivência acadêmica voltada ao cuidado com as pessoas, ao trabalho em equipe e ao desenvolvimento de novos conhecimentos. Demonstra uma postura aberta ao aprendizado, à colaboração e à construção de novas conexões."
  },
  {
    nome: "Uramar Alencar",
    diretoria: "",  // definido em 07/11/2026
    foto: "uramar-da-silva-alencar.jpg",
    sobre: "Aguém responsável e que busca aprender e evoluir constantemente. Comecei a trabalhar em uma oficina mecânica com meu pai, depois passei cinco anos trabalhando com teatro. Também trabalhei por bastante tempo na área operacional, em chão de fábrica de diferentes empresas. Nos últimos cinco anos, atuei na área de marketing, trabalhando com design gráfico e produção de vídeos. Estou sempre em busca de crescimento pessoal e profissional."
  },
  {
    nome: "Wesley Albino",
    diretoria: "",  // definido em 07/11/2026
    foto: "wesley-luiz-ferreira-albino.jpg",
    sobre: "25 anos, aluno da fmp e integrante da empresa junior."
  }
];

/* =========================================================
   Radar de Gestão — notícias curadas (protótipo).
   Cada item foi lido na fonte em 07/11/2026. Os resumos são nossos.
   - area: use exatamente o nome de uma solução (ver window.SOLUCOES)
   - data: ISO, usada só para ordenar; rotulo: o que aparece na tela
   - nota: limites do dado (amostra, data, tipo de fonte). Deixe vazio se não houver.
   Quando houver login, "area" é o campo que vai filtrar o feed de cada pessoa.
   ========================================================= */
window.NOTICIAS = [
  {
    area: "Gestão de Projetos",
    tipo: "Pesquisa",
    data: "2026-10-08", rotulo: "8 out 2026",
    titulo: "Só 6% dos projetos no Brasil fecham dentro de prazo, custo e escopo",
    resumo: "Pesquisa da ARTIA com 1.265 profissionais mostra que apenas 6% dos projetos terminam como foram planejados e que 48,7% das organizações não têm um escritório de projetos estruturado. Já 43,3% combinam métodos preditivos e ágeis.",
    paraVoce: "Responsável, prazo e rotina de acompanhamento definidos no início são o básico para o projeto não depender de sorte.",
    nota: "A matéria não informa o período da coleta.",
    fonte: "Revista Quero (pesquisa ARTIA)",
    url: "https://querobolsa.com.br/revista/panorama-de-gestao-de-projetos-brasil-2026-o-que-os-dados-revelam"
  },
  {
    area: "Gestão por Processos",
    tipo: "Pesquisa",
    data: "2026-07-31", rotulo: "Jul 2026",
    titulo: "95% das empresas pesquisadas pela Bain já usam IA",
    resumo: "A Bain ouviu 140 empresas brasileiras com faturamento a partir de R$ 40 milhões. Entre elas, 95% usam IA, cerca de 40% escalaram ao menos um caso de uso e 62% relatam impacto financeiro direto. Segurança de dados e falta de expertise interna estão entre os maiores gargalos.",
    paraVoce: "A amostra é de empresas grandes, então não representa o pequeno negócio. Antes de automatizar qualquer coisa, vale ter o processo desenhado.",
    nota: "A página não mostra a data de publicação; a pesquisa foi feita em julho de 2026.",
    fonte: "Bain & Company",
    url: "https://www.bain.com/pt-br/insights/uso-de-ia-chega-a-95-das-empresas-no-brasil/"
  },
  {
    area: "Gestão por Processos",
    tipo: "Opinião",
    data: "2026-07-12", rotulo: "12 jul 2026",
    titulo: "Automatizar um processo ruim só acelera o problema",
    resumo: "Em coluna no Olhar Digital, Renan Salinas (Yank Solutions) defende que a hiperautomação, que junta IA, RPA, BPM e análise de dados, rende mais em empresas que revisam e padronizam seus processos antes de automatizar. Ele cita levantamento da PwC segundo o qual 69% dos CEOs brasileiros querem ampliar o uso de IA em suas plataformas tecnológicas.",
    paraVoce: "Mapear como o trabalho acontece hoje é o primeiro passo, e é onde começa a nossa solução de gestão por processos.",
    nota: "Texto de opinião; o dado da PwC é citado pelo colunista.",
    fonte: "Olhar Digital",
    url: "https://olhardigital.com.br/2026/07/12/colunistas/hiperautomacao-a-nova-fronteira-da-competitividade-empresarial/"
  },
  {
    area: "Gestão de Marketing",
    tipo: "Pesquisa",
    data: "2026-06-24", rotulo: "24 jun 2026",
    titulo: "Pequenos negócios querem vender mais; grandes querem cortar custos",
    resumo: "Na pesquisa Perspectivas Digitais nos Negócios (Sebrae, FGV e Google), aumentar as vendas é o resultado mais importante para 57% dos MEIs e 50% das micro e pequenas empresas. Entre médias e grandes, a prioridade é reduzir custos operacionais (47%). Marketing e vendas é a área que mais recebe investimento em tecnologia nos pequenos negócios: 40% dos MEIs e 35% das MPEs.",
    paraVoce: "Quem é pequeno investe primeiro onde o cliente aparece: posicionamento, redes e canais de venda.",
    nota: "A matéria não informa o tamanho da amostra nem o período da pesquisa.",
    fonte: "Agência Sebrae de Notícias",
    url: "https://www.agenciasebrae.com.br/dados/pequenos-negocios-focam-em-vendas-com-ferramentas-digitais-e-contrastam-com-medias-e-grandes-empresas/"
  },
  {
    area: "Gestão Financeira",
    tipo: "Notícia",
    data: "2026-06-08", rotulo: "Jun 2026",
    titulo: "Um quarto dos pequenos negócios pediu crédito, mas só 43% foram aprovados",
    resumo: "Reportagem do Extra, republicada no site contadores.cnt.br, traz dados da Pesquisa Pulso, do Sebrae: cerca de um quarto dos pequenos negócios pediu empréstimo, e apenas 43% foram aprovados. Em março, 28% tinham dívidas em atraso. A matéria também reúne dicas, como começar registrando vendas e despesas.",
    paraVoce: "Registrar entradas e saídas é o primeiro passo de qualquer diagnóstico financeiro.",
    nota: "Link para a republicação; o mês vem do endereço da página, que não mostra a data.",
    fonte: "Extra, via contadores.cnt.br",
    url: "https://contadores.cnt.br/projetos/35/noticias/empresariais/2026/06/08/boa-gestao-ajuda-pequenos-negocios-a-superarem-desafios-no-pais-veja-guia.html"
  },
  {
    area: "Gestão Financeira",
    tipo: "Guia",
    data: "2026-03-10", rotulo: "10 mar 2026",
    titulo: "Guia: gestão financeira simples para pequenos negócios",
    resumo: "Artigo do blog colaborativo da Comunidade Sebrae/PR recomenda separar as contas pessoais das da empresa, registrar entradas e saídas numa planilha revisada toda semana e projetar o caixa para 90 dias. Sugere ainda manter uma reserva equivalente a três meses de despesas fixas.",
    paraVoce: "Lucro no papel não paga conta: o prazo de receber e o de pagar mudam tudo. É isso que um diagnóstico de fluxo de caixa mede.",
    nota: "Conteúdo de colaborador; a própria página avisa que o Sebrae não responde por conteúdo de terceiros.",
    fonte: "Comunidade Sebrae/PR",
    url: "https://sebraepr.com.br/comunidade/artigo/gestao-financeira-simplificada-para-pequenos-negocios"
  },
  {
    area: "Gestão de Marketing",
    tipo: "Pesquisa",
    data: "2025-02-18", rotulo: "18 fev 2025",
    titulo: "Quase metade dos pequenos negócios já pagou por anúncio online",
    resumo: "Segundo a 9ª edição da Pesquisa Pulso dos Pequenos Negócios, do Sebrae, 48% já pagaram por anúncios na internet: 59% entre micro e pequenas empresas e 39% entre MEIs. Cerca de 70% vendem com alguma ferramenta digital. WhatsApp (81%) e Instagram (60%) são os canais mais usados.",
    paraVoce: "O atendimento costuma acontecer no WhatsApp, então responder ali com organização faz parte de qualquer plano de presença digital.",
    nota: "Dados coletados de 25/11 a 17/12/2024; a matéria não informa a amostra.",
    fonte: "Portal ContNews (texto do Sebrae)",
    url: "https://www.portalcontnews.com.br/?p=330345"
  },
  {
    area: "Gestão de Projetos",
    tipo: "Opinião",
    data: "2023-04-29", rotulo: "29 abr 2023",
    titulo: "OKR não é estratégia: é uma forma de torná-la clara",
    resumo: "Em artigo de convidado no Startupi, Pedro Signorelli desfaz mitos sobre gestão por objetivos e resultados. Para ele, OKR sintetiza a estratégia em vez de substituí-la, e trocar o nome de \"metas\" para \"OKR\" não muda resultado sem mudar processos e incentivos.",
    paraVoce: "Meta só funciona com contexto e acompanhamento. Por isso definimos metas e indicadores junto com você.",
    nota: "Texto de 2023, mantido como leitura de base. Não traz dados de pesquisa.",
    fonte: "Startupi",
    url: "https://startupi.com.br/mentiras-sobre-gestao-por-objetivos-e-resultados/"
  },
  {
    area: "Gestão Estratégica",
    tipo: "Análise",
    data: "2026-10-21", rotulo: "21 out 2026",
    titulo: "CEOs brasileiros dedicam 57% do tempo a temas de até um ano e 11% ao longo prazo",
    resumo: "Em texto no Capital Aberto, as sócias da Recíproka Graziela Bernardo e Deusa Marcon citam a 29ª CEO Survey, da PwC: entre os CEOs brasileiros, 57% do tempo vai para temas de até um ano e 11% para o longo prazo, e 38% se dizem muito ou extremamente expostos à instabilidade macroeconômica.",
    paraVoce: "Transformar o plano de longo prazo em iniciativas com dono e prazo é o que a gestão estratégica faz no dia a dia.",
    nota: "A página mostra o selo \"Um conteúdo\" da Recíproka, sem rótulo explícito de publicidade. Os números são da pesquisa da PwC, citada pelas autoras.",
    fonte: "Capital Aberto (texto da Recíproka)",
    url: "https://capitalaberto.com.br/insights/reciproka/2026/10/planejamento-estrategico-faz-frente-a-incerteza-em-2027"
  },
  {
    area: "Gestão Estratégica",
    tipo: "Opinião",
    data: "2026-08-05", rotulo: "5 ago 2026",
    titulo: "Plano estratégico precisa virar ações de 90 dias, diz CEO do G4",
    resumo: "Em matéria da Times Brasil, Misa Antonini, CEO do G4, recomenda escolher quatro ou cinco iniciativas prioritárias por ano, cada uma com meta mensurável, responsável individual, prazo máximo de 90 dias e primeiro passo definido. Ela propõe um calendário fixo de revisão: lançar o plano em janeiro, avaliar projetos em abril, revisar metas em julho e começar o plano seguinte em outubro.",
    paraVoce: "Plano bom tem dono, prazo e revisão marcada, e é isso que acompanhamos junto com você.",
    nota: "Orientação de uma executiva, sem pesquisa; os valores citados são exemplos dela. A data vem da página, que traz uma marcação de atualização inconsistente.",
    fonte: "Times Brasil",
    url: "https://timesbrasil.com.br/brasil/planos-estrategicos-falham-quando-nao-se-transformam-em-acoes-de-curto-prazo/"
  }
];
