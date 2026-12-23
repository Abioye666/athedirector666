export const LINKEDIN_URL = 'https://www.linkedin.com/in/athedirector/';
export const INSTAGRAM_URL = 'https://www.instagram.com/athedirector/';

export const HERO_IMAGE = {
  src: '/images/home-wallpaper.webp',
  src1100: '/images/home-wallpaper-1100.webp',
  srcSet: '/images/home-wallpaper-1100.webp 1100w, /images/home-wallpaper.webp 2048w',
  width: 2048,
  height: 1152,
} as const;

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
      prefix: 'Abioyê. ',
      phrases: ['Art Direction', 'Visual Storytelling'] as readonly string[],
      suffixes: [' & ', ''] as readonly string[],
      full: 'Abioyê. Art Direction & Visual Storytelling',
    },
    nav: {
      creativeDirection: 'Creative direction',
      about: 'About',
      instagram: 'Instagram',
    },
    about: {
      bio: 'Graduando em Ciências Sociais pela Universidade Federal de Uberlândia (UFU) e em Publicidade e Propaganda pela Universidade de Uberaba (Uniube). Tem forte interesse e foco de pesquisa na área de Antropologia do Consumo, investigando as interseções entre cultura, linguagem e comportamento humano aplicados às dinâmicas de mercado. No âmbito profissional, possui 8 anos de experiência atuando como estrategista de marca e diretor criativo nos mercados B2B e B2C. É fundador e idealizador da athedirector, estúdio de criação, pesquisa & cultura, consultoria independente de marca e estratégia criativa, onde desenvolve projetos de ponta a ponta, da pesquisa multidisciplinar e análise de comportamento.',
      linkedin: 'Linkedin',
      email: 'Email',
    },
    creativeDirection: {
      projectMina: 'Mina, de Costas Marcadas pelo Ouro - 2026',
      projectPrata: 'Sorrisos de Prata - 2026',
    },
    mina: {
      line1: ['Mina,', 'de', 'Costas'] as readonly string[],
      line2: [] as readonly string[],
      line3: 'Marcadas pelo Ouro',
      paragraphs: [
        [
          'Mina, de costas marcadas pelo ouro foi uma idealização editorial para complementar toda a cultura por trás da athedirector, estúdio de criação, pesquisa & cultura, que carrega o ouro como principal elemento de sua marca. conceituado em cima de costa da mina (áfrica ocidental), tem como objetivo traduzir em imagens toda a força cultural que essa simbologia pertence ao estúdio. onde povos africanos foram escravizados e explorados nos séculos ix e x.',
        ],
        [
          'O termo "mina" era largamente usado como denominação genérica para designar a etnia dos escravos africanos ou descendentes no continente americano que vinham da região. as diversas etnias africanas (nagô, jeje, hauça), traficadas a partir da costa da mina para a bahia promoveram o maior ciclo de revoltas escravas no brasil colonial. o cabo de palmas, marco inicial da região, foi utilizado como limite de apresamento legal, após os tratados de limitação do tráfico negreiro no século xix [ver abolição gradual do tráfico de escravos]. com a extinção do tráfico humano',
        ],
      ] as readonly (readonly string[])[],
    },
    prata: {
      line1: ['CAP.', '01', '·', 'PRÉ'] as readonly string[],
      line2: [] as readonly string[],
      line3: 'PRODUÇÃO · B&W STUDY',
      paragraphs: [
        [
          'O metal que inventou a fotografia saiu da placa e ocupou o corpo.',
          'A rua raramente espera um museu decidir o que tem valor. Inspirado na tensão de "Jóias do Bairro" (Leall ft. Borges), este primeiro capítulo trata o preto e branco não como nostalgia estética, mas como arquivo: luz gravada sobre quem, durante décadas, quase não era escolhido para ficar no quadro',
        ],
        [
          'Antes de qualquer rosto, existe o atrito entre luz e metal. A fotografia nasceu assim: sais de prata reagindo ao mínimo clarão para impedir que um instante sumisse. Aqui, a emulsão troca o papel pelo esmalte do dente. Não é enfeite é o primeiro registro de presença.',
        ],
        [
          'Todo retrato começa no escuro. É no banho químico no atrito bruto entre ausência e clarão que uma imagem deixa de ser intenção e ganha contorno. Fora da vitrine oficial, o bairro opera na mesma lógica: molda vocabulário, postura e desejo na sombra, muito antes de o mercado notar.',
        ],
      ] as readonly (readonly string[])[],
    },
  },
  en: {
    topBio: {
      prefix: 'Abioyê. ',
      phrases: ['Art Direction', 'Visual Storytelling'] as readonly string[],
      suffixes: [' & ', ''] as readonly string[],
      full: 'Abioyê. Art Direction & Visual Storytelling',
    },
    nav: {
      creativeDirection: 'Creative direction',
      about: 'About',
      instagram: 'Instagram',
    },
    about: {
      bio: 'Undergraduate in Social Sciences at the Federal University of Uberlândia (UFU) and in Advertising and Marketing at the University of Uberaba (Uniube). He has a strong research focus on the Anthropology of Consumption, investigating the intersections between culture, language, and human behavior applied to market dynamics. Professionally, he brings 8 years of experience as a brand strategist and creative director across B2B and B2C markets. He is the founder and creator of athedirector, creative, research & culture studio, an independent brand and creative strategy consultancy where he develops end-to-end projects, from multidisciplinary research to behavioral analysis.',
      linkedin: 'Linkedin',
      email: 'Email',
    },
    creativeDirection: {
      projectMina: 'Mina, Marked on the Back by Gold - 2026',
      projectPrata: 'Silver Smiles - 2026',
    },
    mina: {
      line1: ['Mina,', 'Marked', 'on'] as readonly string[],
      line2: [] as readonly string[],
      line3: 'the Back by Gold',
      paragraphs: [
        [
          'Mina, marked on the back by gold was an editorial conception created to complement the entire culture behind athedirector, creative, research & culture studio, which carries gold as the core element of its brand. conceptualized upon the mina coast (west africa), its goal is to translate into images the full cultural power that this symbolism holds for the studio—where african peoples were enslaved and exploited in the 9th and 10th centuries.',
        ],
        [
          'The term "mina" was widely used as a generic designation to identify the ethnicity of enslaved africans or their descendants in the americas who came from that region. the diverse african ethnic groups (nagô, jeje, hausa), trafficked from the mina coast to bahia, led the largest cycle of slave revolts in colonial brazil. cape palmas, the initial landmark of the region, was used as the legal boundary for capture following the 19th-century treaties restricting the slave trade [see gradual abolition of the slave trade]. with the abolition of human trafficking',
        ],
      ] as readonly (readonly string[])[],
    },
    prata: {
      line1: ['CH.', '01', '·', 'PRE'] as readonly string[],
      line2: [] as readonly string[],
      line3: 'PRODUCTION · B&W STUDY',
      paragraphs: [
        [
          'The metal that invented photography left the plate and occupied the body.',
          'The street rarely waits for a museum to decide what holds value. Inspired by the tension of "Jóias do Bairro" (Leall ft. Borges), this first chapter treats black and white not as aesthetic nostalgia, but as an archive: light etched onto those who, for decades, were rarely chosen to remain in the frame',
        ],
        [
          'Before any face, there is friction between light and metal. Photography was born this way: silver salts reacting to the faintest flash to keep a moment from vanishing. Here, the emulsion trades paper for tooth enamel. It is not ornament—it is the first record of presence.',
        ],
        [
          'Every portrait begins in the dark. It is in the chemical bath, in the raw friction between absence and flash, that an image stops being intention and gains contour. Outside the official showcase, the neighborhood operates by the same logic: shaping vocabulary, posture, and desire in the shadow, long before the market notices.',
        ],
      ] as readonly (readonly string[])[],
    },
  },
} as const;
