export const LINKEDIN_URL = 'https://www.linkedin.com/in/athedirector/';
export const INSTAGRAM_URL = 'https://www.instagram.com/athedirector/';

export const PROJECT_SLIDE_WIDTH = 2048;
export const PROJECT_SLIDE_HEIGHT = 1152;

export function getSlideSrcSet(src: string): string {
  const smallSrc = src.replace(/\.webp$/, '-1100.webp');
  return `${smallSrc} 1100w, ${src} ${PROJECT_SLIDE_WIDTH}w`;
}

export interface EditorialSlide {
  src: string;
  altPt: string;
  altEn: string;
}

export interface EditorialSection {
  heading?: string;
  paragraphs: readonly string[];
  tight?: boolean;
}

export const SHARED_PROJECT_CREDITS_PT: readonly string[] = [
  'Tipo: Projeto autoral · Direção de arte & narrativa visual',
  'Ano: 2026',
  'Para: Athedirector (construção de universo próprio)',
  'Papel: Execução solo ponta a ponta: pesquisa, conceito, direção criativa, direção de arte, fotografia e pós-produção',
  'Técnica: Produção híbrida fotografia real integrada a inteligência artificial',
];

export const SHARED_PROJECT_CREDITS_EN: readonly string[] = [
  'Type: Authorial project · Art direction & visual storytelling',
  'Year: 2026',
  'For: Athedirector (brand universe building)',
  'Role: End-to-end solo execution: research, concept, creative direction, art direction, photography, and post-production',
  'Technique: Hybrid production, real photography integrated with artificial intelligence',
];

export const MINA_SLIDES: readonly EditorialSlide[] = [
  {
    src: '/images/mina-editorial-cover.webp',
    altPt: 'Capa editorial — Mina, de costas marcadas pelo ouro',
    altEn: 'Editorial cover — Mina, seen from behind, marked by gold',
  },
  {
    src: '/images/mina-ouro-2.webp',
    altPt: 'Ouro 2 — Barra de ouro sobre terra escura',
    altEn: 'Gold 2 — Gold bar resting on dark earth',
  },
  {
    src: '/images/mina-03-magnific.webp',
    altPt: 'Mina, de Costas Marcadas pelo Ouro — Retrato em luz dourada',
    altEn: 'Mina, Marked on the Back by Gold — Portrait in golden light',
  },
  {
    src: '/images/mina-04-cenario-cima.webp',
    altPt: 'Cenário de cima — Vista superior da instalação sobre terra',
    altEn: 'Overhead stage — Top view of the installation on earth',
  },
  {
    src: '/images/mina-05-santos.webp',
    altPt: 'Santos — Composição sacra e barroca sobre terra',
    altEn: 'Saints — Sacred baroque composition on earth',
  },
  {
    src: '/images/mina-06-cenario-terra.webp',
    altPt: 'Cenário Terra — Instalação escultórica e objetos rituais',
    altEn: 'Earth stage — Sculptural installation and ritual objects',
  },
  {
    src: '/images/mina-07-festival-1.webp',
    altPt: 'Festival 1 — Exibição noturna ao ar livre',
    altEn: 'Festival 1 — Open-air night screening',
  },
  {
    src: '/images/mina-08-festival-2.webp',
    altPt: 'Festival 2 — Projeção cinematográfica de costas marcadas pelo ouro',
    altEn: 'Festival 2 — Cinematic projection of a back marked by gold',
  },
  {
    src: '/images/mina-09-festival-3.webp',
    altPt: 'Festival 3 — Projeção da barra de ouro para o público',
    altEn: 'Festival 3 — Gold bar projection before the audience',
  },
  {
    src: '/images/mina-10-festival-4.webp',
    altPt: 'Festival 4 — Público reunido diante da projeção',
    altEn: 'Festival 4 — Audience gathered before the projection',
  },
];

/* Exact Figma order for Sorrisos de Prata (node 563:10) — Cover first */
export const PRATA_SLIDES: readonly EditorialSlide[] = [
  {
    src: '/images/prata-03.webp',
    altPt: 'Retrato de modelo com sorriso de prata, anéis e tênis Mizuno no peito',
    altEn: 'Editorial portrait of model with silver smile, rings, and Mizuno sneakers',
  },
  {
    src: '/images/prata-04.webp',
    altPt: 'Formas orgânicas brancas sobre fundo preto — Sorrisos de Prata',
    altEn: 'White organic shapes on black backdrop — Silver Smiles',
  },
  {
    src: '/images/prata-02.webp',
    altPt: 'Tênis Mizuno com corrente de prata — Sorrisos de Prata',
    altEn: 'Mizuno sneakers with silver chain — Silver Smiles',
  },
  {
    src: '/images/prata-06.webp',
    altPt: 'Formas orgânicas pretas sobre fundo branco — Sorrisos de Prata',
    altEn: 'Black organic shapes on white backdrop — Silver Smiles',
  },
  {
    src: '/images/prata-01.webp',
    altPt: 'Close-up do sorriso com dentes de prata (grillz) e dedos com anéis',
    altEn: 'Close-up of smile with silver grillz and ringed fingers',
  },
  {
    src: '/images/prata-05.webp',
    altPt: 'Macro detalhe de grillz de prata e textura dos dentes',
    altEn: 'Macro detail of silver grillz and dental texture',
  },
  {
    src: '/images/prata-07.webp',
    altPt: 'Tipografia japonesa クリエイティブ・ディレクター (Diretor Criativo) — Sorrisos de Prata',
    altEn: 'Japanese typography クリエイティブ・ディレクター (Creative Director) — Silver Smiles',
  },
];

export const SITE_TRANSLATIONS = {
  pt: {
    topBio: {
      full: 'Abioyê. Direção de Arte & Narrativa Visual',
    },
    home: {
      brand: 'ABIOYÊ',
      taglineAria: 'Direção Criativa e histórias visuais',
      line1Left: 'Direção Criativa',
      line1Right: 'e',
      line2Left: 'histórias',
      line2Right: 'visuais',
      navCreativeDirection: 'Direção Criativa',
      navAbout: 'Sobre',
      navInstagram: 'Instagram',
    },
    about: {
      bio: 'Graduando em Ciências Sociais pela Universidade Federal de Uberlândia (UFU) e em Publicidade e Propaganda pela Universidade de Uberaba (Uniube). Tem forte interesse e foco de pesquisa na área de Antropologia do Consumo, investigando as interseções entre cultura, linguagem e comportamento humano aplicados às dinâmicas de mercado. No âmbito profissional, possui 8 anos de experiência atuando como estrategista de marca e diretor criativo nos mercados B2B e B2C. É fundador e idealizador da athedirector, estúdio de criação, pesquisa & cultura, consultoria independente de marca e estratégia criativa, onde desenvolve projetos de ponta a ponta, da pesquisa multidisciplinar e análise de comportamento.',
      linkedin: 'Linkedin',
      email: 'Email',
    },
    creativeDirection: {
      projectMina: 'Mina, de Costas Marcadas pelo Ouro - 2026',
      projectPrata: 'Sorrisos de Prata - 2026',
      projectDelirium: 'Delirium - 2027',
      projectDeliriumStatus: 'Em andamento',
    },
    mina: {
      headlineRows: [
        ['Mina,', 'de', 'Costas'],
        ['Marcadas', 'pelo'],
      ] as readonly (readonly string[])[],
      headlineLast: 'Ouro',
      sections: [
        {
          heading: 'PONTO DE PARTIDA',
          tight: true,
          paragraphs: [
            'O conceito parte da Costa da Mina, na África Ocidental região marcada pela extração de ouro e, entre os séculos XV e XIX, por uma das principais rotas do tráfico transatlântico de pessoas escravizadas rumo ao Brasil, especialmente à Bahia. Nas Américas, "mina" virou rótulo genérico para povos diversos como nagôs, jejes e hauçás que, além da força de trabalho, trouxeram repertório cultural e lideraram importantes ciclos de resistência e revoltas no Brasil colonial e imperial. Aqui, o ouro deixa de ser enfeite e passa a carregar peso, trabalho e permanência. Mina, de Costas Marcadas pelo Ouro foi uma idealização editorial para complementar toda a cultura por trás da athedirector, estúdio de criação, pesquisa & cultura, que carrega o ouro como principal elemento de sua marca. Conceituado em cima de Costa da Mina (África Ocidental), tem como objetivo traduzir em imagens toda a força cultural que essa simbologia pertence ao estúdio.',
          ],
        },
        {
          heading: 'DECISÕES E DIREÇÃO CRIATIVA',
          paragraphs: [
            'O nome "Abioye" é de origem Iorubá, um grupo étnico da África Ocidental, principalmente da Nigéria. Em Iorubá, "Abioye" significa "nascido na realeza" ou "nascido para a realeza". É um nome que denota nobreza e um forte senso de destino. A etimologia do nome deriva das palavras "Abi" (nascido em) e "Oye" (realeza). Nomes derivados ou associados podem incluir variações culturais ou nomes com significados semelhantes relacionados à realeza ou nobreza.',
            'Devido à especificidade cultural e origem étnica do nome "Abioye", informações sobre pessoas famosas com esse nome podem ser limitadas ou menos amplamente documentadas em fontes de língua portuguesa. No entanto, em comunidades onde nomes Iorubá são comuns, "Abioye" pode ser encontrado entre indivíduos que se destacam em suas áreas locais, contribuindo para suas comunidades através de várias profissões e atividades. Realeza ou Nobreza são pessoas muito ricas antigamente, como o significado do meu nome tem berço dessa origem, decidi utilizar a “barra de ouro” como uma forma de representação subjetiva do nome abioyê (origem de athedirector).',
            'Como executei o projeto sozinho, parti de fotografias reais e usei a inteligência artificial para ampliar os cenários e chegar ao clima certo, cuidando para não deixar a terra e a luz com cara de montagem. Também pensei na série fora da tela pequena: o ensaio termina testando essas mesmas imagens em projeção noturna, justamente para ver se o que funciona no detalhe continua de pé quando é visto de longe, em tela grande.',
          ],
        },
      ] as readonly EditorialSection[],
      credits: SHARED_PROJECT_CREDITS_PT,
    },
    prata: {
      headlineRows: [
        ['CAP.', '01', '·', 'PRÉ'],
        ['PRODUÇÃO', '·', 'B&W'],
      ] as readonly (readonly string[])[],
      headlineLast: 'STUDY',
      sections: [
        {
          paragraphs: [
            'O metal que inventou a fotografia saiu da placa e ocupou o corpo. A rua raramente espera um museu decidir o que tem valor. Inspirado na tensão de "Jóias do Bairro" (Leall ft. Borges), este primeiro capítulo trata o preto e branco não como nostalgia estética, mas como arquivo: luz gravada sobre quem, durante décadas, quase não era escolhido para ficar no quadro',
            'Antes de qualquer rosto, existe o atrito entre luz e metal. A fotografia nasceu assim: sais de prata reagindo ao mínimo clarão para impedir que um instante sumisse. Aqui, a emulsão troca o papel pelo esmalte do dente. Não é enfeite é o primeiro registro de presença.',
            'Todo retrato começa no escuro. É no banho químico no atrito bruto entre ausência e clarão que uma imagem deixa de ser intenção e ganha contorno. Fora da vitrine oficial, o bairro opera na mesma lógica: molda vocabulário, postura e desejo na sombra, muito antes de o mercado notar.',
          ],
        },
      ] as readonly EditorialSection[],
      credits: SHARED_PROJECT_CREDITS_PT,
    },
  },
  en: {
    topBio: {
      full: 'Abioyê. Art Direction & Visual Storytelling',
    },
    home: {
      brand: 'ABIOYÊ',
      taglineAria: 'Creative Direction & visual stories',
      line1Left: 'Creative Direction',
      line1Right: '&',
      line2Left: 'visual',
      line2Right: 'stories',
      navCreativeDirection: 'Creative Direction',
      navAbout: 'About',
      navInstagram: 'Instagram',
    },
    about: {
      bio: 'Undergraduate in Social Sciences at the Federal University of Uberlândia (UFU) and in Advertising and Marketing at the University of Uberaba (Uniube). He has a strong research focus on the Anthropology of Consumption, investigating the intersections between culture, language, and human behavior applied to market dynamics. Professionally, he brings 8 years of experience as a brand strategist and creative director across B2B and B2C markets. He is the founder and creator of athedirector, creative, research & culture studio, an independent brand and creative strategy consultancy where he develops end-to-end projects, from multidisciplinary research to behavioral analysis.',
      linkedin: 'Linkedin',
      email: 'Email',
    },
    creativeDirection: {
      projectMina: 'Mina, Marked on the Back by Gold - 2026',
      projectPrata: 'Silver Smiles - 2026',
      projectDelirium: 'Delirium - 2027',
      projectDeliriumStatus: 'In progress',
    },
    mina: {
      headlineRows: [
        ['Mina,', 'Marked', 'on'],
        ['the Back', 'by'],
      ] as readonly (readonly string[])[],
      headlineLast: 'Gold',
      sections: [
        {
          heading: 'STARTING POINT',
          tight: true,
          paragraphs: [
            'The concept originates from the Mina Coast in West Africa, a region marked by gold extraction and, between the 15th and 19th centuries, by one of the primary routes of the transatlantic trade of enslaved peoples toward Brazil, especially Bahia. In the Americas, "mina" became a generic label for diverse peoples, including Nagô, Jeje, and Hausa, who, beyond their labor, brought rich cultural heritage and led major cycles of resistance and revolts in colonial and imperial Brazil. Here, gold ceases to be ornament and begins to carry weight, labor, and permanence. Mina, Marked on the Back by Gold was an editorial conception created to complement the entire culture behind athedirector, creative, research & culture studio, which carries gold as the core element of its brand. Conceptualized upon the Mina Coast (West Africa), it aims to translate into images the full cultural power that this symbolism holds for the studio.',
          ],
        },
        {
          heading: 'DECISIONS & CREATIVE DIRECTION',
          paragraphs: [
            'The name "Abioye" is of Yoruba origin, an ethnic group from West Africa, primarily Nigeria. In Yoruba, "Abioye" means "born into royalty" or "born for royalty." It is a name that denotes nobility and a strong sense of destiny. Its etymology derives from the words "Abi" (born into) and "Oye" (royalty). Related or derived names may include cultural variations or names with similar meanings tied to royalty or nobility.',
            'Due to the cultural specificity and ethnic origin of the name "Abioye", records of famous figures bearing this name may be limited or less widely documented in Portuguese-language sources. However, in communities where Yoruba names are common, "Abioye" can be found among individuals who stand out locally, contributing to their communities across diverse professions and fields. Royalty and nobility historically represented great wealth; because the meaning of my name is rooted in that heritage, I chose the "gold bar" as a subjective visual representation of the name abioyê (the origin of athedirector).',
            'Because I executed the project solo, I started from real photographs and used artificial intelligence to expand the sets and reach the right atmosphere, taking care never to let the earth or light look artificial. I also conceived the series beyond the small screen: the editorial concludes by testing those very same images in nighttime outdoor projections, precisely to see whether what works in fine detail still stands strong when viewed from afar on a large scale.',
          ],
        },
      ] as readonly EditorialSection[],
      credits: SHARED_PROJECT_CREDITS_EN,
    },
    prata: {
      headlineRows: [
        ['CH.', '01', '·', 'PRE'],
        ['PRODUCTION', '·', 'B&W'],
      ] as readonly (readonly string[])[],
      headlineLast: 'STUDY',
      sections: [
        {
          paragraphs: [
            'The metal that invented photography left the plate and occupied the body. The street rarely waits for a museum to decide what holds value. Inspired by the tension of "Jóias do Bairro" (Leall ft. Borges), this first chapter treats black and white not as aesthetic nostalgia, but as an archive: light etched onto those who, for decades, were rarely chosen to remain in the frame',
            'Before any face, there is friction between light and metal. Photography was born this way: silver salts reacting to the faintest flash to keep a moment from vanishing. Here, the emulsion trades paper for tooth enamel. It is not ornament, it is the first record of presence.',
            'Every portrait begins in the dark. It is in the chemical bath, in the raw friction between absence and flash, that an image stops being intention and gains contour. Outside the official showcase, the neighborhood operates by the same logic: shaping vocabulary, posture, and desire in the shadow, long before the market notices.',
          ],
        },
      ] as readonly EditorialSection[],
      credits: SHARED_PROJECT_CREDITS_EN,
    },
  },
} as const;
