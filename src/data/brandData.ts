export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
  previewImage: string;
  previewAlt: string;
  icon: 'share' | 'video' | 'camera';
  whatsappUrl: string;
}

export interface PortfolioItem {
  id: string;
  title: string;
  client: string;
  category: string;
  filterKey: 'redes' | 'gastronomia' | 'campanhas';
  contextNote: string;
  src: string;
  width: number;
  height: number;
  alt: string;
}

export interface ProofCase {
  id: string;
  client: string;
  segment: string;
  resultHeadline: string;
  summary: string;
  deliverableNote: string;
  hasCertificateAction?: boolean;
}

export const WHATSAPP_MAIN_URL =
  'https://wa.me/5521966999881?text=Ol%C3%A1,%20sou%20Roberto.%20Gostaria%20de%20mais%20informa%C3%A7%C3%B5es';

export function buildServiceWhatsAppUrl(serviceTitle: string): string {
  const msg = `Olá, Roberto! Vim pelo portfólio da MKTcriativehouse e gostaria de mais informações sobre ${serviceTitle}.`;
  return `https://wa.me/5521966999881?text=${encodeURIComponent(msg)}`;
}

export const BRAND = {
  name: 'MKTcriativehouse',
  founder: 'Roberto Silva Junior',
  region: 'Estado do Rio de Janeiro',
  experience: '+5 anos de atuação',
  whatsappDisplay: '(21) 96699-9881',
  whatsappUrl: WHATSAPP_MAIN_URL,
  instagramHandle: '@mktcriativehouse',
  instagramUrl: 'https://www.instagram.com/mktcriativehouse/',
  linkedinLabel: 'Roberto Silva Junior',
  linkedinUrl:
    'https://www.linkedin.com/in/roberto-silva-junior-083564309?utm_source=share_via&utm_content=profile&utm_medium=member_android',
  email: 'robertofaisk@hotmail.com',
  emailUrl: 'mailto:robertofaisk@hotmail.com',
  logo3dSrc: '/assets/aistudio/file_00000000a948820e95b2e6febee8b732_69f6b6f9.png',
  logo3dAlt: 'Logo 3D branco da MKTcriativehouse sobre fundo preto.',
  founderPortraitSrc: '/assets/portfolio/roberto-silva-junior.jpg',
  founderPortraitAlt:
    'Retrato de Roberto Silva Junior, fundador da MKTcriativehouse, sentado em uma poltrona diante de um fundo vinho.',
};

export const HERO_PILLARS = [
  {
    id: 'estrategia',
    title: 'Estratégia Clara',
    description: 'Cada peça nasce com objetivo comercial definido e alinhamento visual à sua marca.',
    icon: 'target' as const,
  },
  {
    id: 'producao',
    title: 'Produção Audiovisual',
    description: 'Captação em vídeo, direção de cena e edição pensadas para reter atenção.',
    icon: 'film' as const,
  },
  {
    id: 'fotografia',
    title: 'Fotografia Comercial',
    description: 'Iluminação e enquadramento profissionais para valorizar produtos e ambientes.',
    icon: 'camera' as const,
  },
  {
    id: 'presenca',
    title: 'Atendimento no RJ',
    description: 'Mais de cinco anos fortalecendo empresas em todo o estado do Rio de Janeiro.',
    icon: 'mapPin' as const,
  },
];

export const ABOUT_CONTENT = {
  kicker: 'Apresentação',
  titleLead: 'Construímos a presença que a sua',
  titleHighlight: 'marca merece.',
  paragraphs: [
    'Há mais de cinco anos, a MKTcriativehouse ajuda empresas a se comunicarem com clareza e autoridade nas redes sociais. A agência nasceu ao observar que bons negócios perdiam espaço simplesmente porque sua imagem digital não refletia a qualidade real de seus produtos.',
    'Sob direção criativa de Roberto Silva Junior, unimos planejamento estratégico, fotografia comercial e produção audiovisual para transformar perfis em vitrines profissionais que geram confiança e preferência em todo o estado do Rio de Janeiro.',
  ],
  differentials: [
    {
      number: '01',
      title: 'Estratégia de comunicação',
      description: 'Cada publicação tem função comercial clara e respeita a identidade da empresa.',
    },
    {
      number: '02',
      title: 'Qualidade de produção',
      description: 'Filmagem, fotografia e tratamento visual com equipamentos profissionais.',
    },
    {
      number: '03',
      title: 'Direção criativa aplicada',
      description: 'Composições pensadas para destacar ofertas, produtos sazonais e campanhas.',
    },
  ],
};

export const SERVICES: ServiceItem[] = [
  {
    id: 'midias-sociais',
    number: '01',
    title: 'Mídias Sociais',
    subtitle: 'Design e planejamento contínuo',
    description:
      'Planejamento visual e criação de peças estratégicas para comunicar ofertas, lançamentos e o posicionamento da sua empresa no Instagram e canais digitais.',
    deliverables: [
      'Artes comerciais para feed e stories',
      'Campanhas sazonais e promocionais',
      'Padronização da identidade visual',
    ],
    previewImage: '/assets/portfolio/fronteira-red-bull.jpg',
    previewAlt: 'Arte comercial produzida para redes sociais destacando produto em alta definição.',
    icon: 'share',
    whatsappUrl: buildServiceWhatsAppUrl('Mídias Sociais'),
  },
  {
    id: 'producao-audiovisual',
    number: '02',
    title: 'Produção Audiovisual',
    subtitle: 'Vídeos institucionais e Reels',
    description:
      'Filmagem profissional, captação direcionada e edição dinâmica para apresentar empresas, bastidores, produtos e campanhas com ritmo comercial.',
    deliverables: [
      'Reels e vídeos verticais de alta retenção',
      'Cobertura de marca e ponto de venda',
      'Roteiro visual, captação e pós-produção',
    ],
    previewImage: '/assets/portfolio/fronteira-monster.jpg',
    previewAlt: 'Composição visual dinâmica produzida para campanha da Fronteira Embalagens.',
    icon: 'video',
    whatsappUrl: buildServiceWhatsAppUrl('Produção Audiovisual'),
  },
  {
    id: 'fotografia',
    number: '03',
    title: 'Fotografia',
    subtitle: 'Produtos, gastronomia e retratos',
    description:
      'Imagens produzidas com rigor técnico em iluminação, enquadramento e direção de arte para elevar a percepção de valor do seu negócio.',
    deliverables: [
      'Fotografia gastronômica e de ambiente',
      'Fotos comerciais de produtos e catálogo',
      'Integração imediata para campanhas digitais',
    ],
    previewImage: '/assets/portfolio/bar-do-peixe.jpg',
    previewAlt: 'Fotografia real de clientes à mesa integrada à arte de divulgação do Bar do Peixe.',
    icon: 'camera',
    whatsappUrl: buildServiceWhatsAppUrl('Fotografia'),
  },
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'red-bull-fronteira',
    title: 'Red Bull na Fronteira Embalagens',
    client: 'Fronteira Embalagens',
    category: 'Redes sociais · Bebidas',
    filterKey: 'redes',
    contextNote:
      'Peça promocional criada para a Fronteira Embalagens destacando a presença da marca Red Bull no ponto de venda com leitura direta e alto contraste.',
    src: '/assets/portfolio/fronteira-red-bull.jpg',
    width: 900,
    height: 1600,
    alt: 'Arte vertical para redes sociais da Fronteira Embalagens com lata de Red Bull centralizada sobre fundo azul vibrante, gelo e elementos gráficos da marca.',
  },
  {
    id: 'monster-fronteira',
    title: 'Monster Mango Loco',
    client: 'Fronteira Embalagens',
    category: 'Redes sociais · Bebidas',
    filterKey: 'redes',
    contextNote:
      'Composição para redes sociais da Fronteira Embalagens apresentando a linha Monster Energy Mango Loco com ambientação tropical e destaque de embalagem.',
    src: '/assets/portfolio/fronteira-monster.jpg',
    width: 901,
    height: 1600,
    alt: 'Arte vertical da Fronteira Embalagens destacando latas de Monster Energy Mango Loco sobre fundo verde com manga, maçã verde e cubos de gelo.',
  },
  {
    id: 'embalagens-sushi',
    title: 'Linha Oriental & Embalagens para Sushi',
    client: 'Fronteira Embalagens',
    category: 'Redes sociais · Comércio',
    filterKey: 'redes',
    contextNote:
      'Peça comercial produzida para a Fronteira Embalagens com foco em bandejas, embalagens para culinária oriental e hashi de bambu.',
    src: '/assets/portfolio/fronteira-sushi.jpg',
    width: 899,
    height: 1599,
    alt: 'Arte vertical da Fronteira Embalagens apresentando bandeja de sushi, embalagem para comida oriental e pacote de hashi de bambu em ambientação temática japonesa.',
  },
  {
    id: 'manteiga-cachoeirinha',
    title: 'Manteiga de Garrafa Cachoeirinha',
    client: 'Fronteira Embalagens',
    category: 'Redes sociais · Alimentos',
    filterKey: 'gastronomia',
    contextNote:
      'Arte desenvolvida para a Fronteira Embalagens valorizando o posicionamento artesanal da Manteiga de Garrafa Cachoeirinha em cenário campestre.',
    src: '/assets/portfolio/fronteira-manteiga.jpg',
    width: 900,
    height: 1600,
    alt: 'Arte vertical da Fronteira Embalagens destacando duas garrafas de Manteiga de Garrafa Cachoeirinha em cenário rural verde com pastagem.',
  },
  {
    id: 'sabado-bar-do-peixe',
    title: 'Sábado é no Bar do Peixe',
    client: 'Bar do Peixe',
    category: 'Fotografia & Redes sociais · Gastronomia',
    filterKey: 'gastronomia',
    contextNote:
      'Peça de divulgação criada para o Bar do Peixe integrando fotografia real de clientes reunidos à mesa com os horários e a identidade da casa.',
    src: '/assets/portfolio/bar-do-peixe.jpg',
    width: 900,
    height: 1600,
    alt: 'Arte vertical Sábado é no Bar do Peixe combinando fotografia de grupo de clientes reunidos à mesa com horários de funcionamento e identidade da casa.',
  },
];

export const BEFORE_AFTER_CASE = {
  title: 'Evolução de Direção Criativa · Dia dos Namorados',
  client: 'Fronteira Embalagens',
  subtitle: 'Comparativo real entre a primeira versão e a entrega final da mesma campanha.',
  description:
    'Na primeira versão, a cesta ocupava o centro sobre fundo vermelho uniforme e tipografia simples. Na revisão criativa, a composição ganhou profundidade humana com o casal em destaque acima da cesta, contraste cromático em vermelho e amarelo com elementos gráficos e hierarquia tipográfica reforçada para dar protagonismo imediato ao prêmio.',
  before: {
    id: 'namorados-antes',
    label: 'Antes · Versão 1',
    title: 'Dia dos Namorados — Primeira Versão',
    client: 'Fronteira Embalagens',
    category: 'Comparativo de portfólio · Antes',
    filterKey: 'campanhas' as const,
    contextNote:
      'Versão inicial da campanha de Dia dos Namorados com fundo uniforme e foco isolado na cesta.',
    src: '/assets/portfolio/namorados-antes.jpg',
    width: 900,
    height: 1600,
    alt: 'Versão inicial da arte de Dia dos Namorados da Fronteira Embalagens com fundo todo vermelho e cesta de chocolates ao centro.',
  },
  after: {
    id: 'namorados-depois',
    label: 'Depois · Versão Final',
    title: 'Dia dos Namorados — Direção Revisada',
    client: 'Fronteira Embalagens',
    category: 'Comparativo de portfólio · Depois',
    filterKey: 'campanhas' as const,
    contextNote:
      'Entrega final com conexão emocional do casal, contraste aprimorado e leitura instantânea da campanha.',
    src: '/assets/portfolio/namorados-depois.jpg',
    width: 899,
    height: 1599,
    alt: 'Versão final da arte de Dia dos Namorados da Fronteira Embalagens com casal se abraçando acima da cesta, corações azuis e fundo vermelho e amarelo.',
  },
};

export const CERTIFICATE = {
  title: 'Certificado Sebrae',
  course: 'Customer Success',
  issuer: 'Sebrae',
  recipient: 'Roberto Silva Junior',
  period: '16/09/2026 a 17/09/2026',
  duration: '10 horas',
  src: '/assets/aistudio/3a23a65c-f1b2-4efb-9765-e7ec59647a0d_679de693.jpeg',
  alt: 'Certificado Sebrae atestando que Roberto Silva Junior concluiu o curso Customer Success de 16/09/2026 a 17/09/2026, com duração de 10 horas.',
  syllabus: [
    '01. Introdução',
    '02. Onde tudo começou',
    '03. Gerenciando o sucesso do cliente',
    '04. Ferramentas de Customer Success',
    '05. A jornada do cliente',
    '06. Métricas para Customer Success',
    '07. Playbook para Customer Success',
    '08. Encerramento',
  ],
};

export const PROOF_METRICS = [
  { value: '+5 anos', label: 'De experiência no mercado criativo' },
  { value: '100% RJ', label: 'Atendimento em todo o estado do Rio' },
  { value: '3 frentes', label: 'Social media, vídeo e fotografia' },
  { value: 'Sebrae', label: 'Qualificação em Customer Success' },
];

export const SOCIAL_PROOF_CASES: ProofCase[] = [
  {
    id: 'case-fronteira',
    client: 'Fronteira Embalagens',
    segment: 'Varejo & Distribuição · Múltiplas Campanhas',
    resultHeadline: 'Consistência visual contínua em linhas de bebidas, alimentos e datas sazonais.',
    summary:
      'Parceria recorrente na criação de peças comerciais para marcas como Red Bull, Monster Energy e Manteiga Cachoeirinha, além da evolução completa da campanha de Dia dos Namorados documentada no comparativo Antes e Depois.',
    deliverableNote: '5+ peças publicadas no portfólio · Direção de arte comercial',
  },
  {
    id: 'case-bar-do-peixe',
    client: 'Bar do Peixe',
    segment: 'Gastronomia · Fotografia & Divulgação',
    resultHeadline: 'Fotografia real integrada à programação semanal para atrair público presencial.',
    summary:
      'Produção fotográfica de ambiente e clientes reunidos à mesa combinada com arte informativa de horários de atendimento, traduzindo o clima real da casa para as redes sociais.',
    deliverableNote: 'Captação fotográfica in loco · Peça de divulgação para feed e stories',
  },
  {
    id: 'case-sebrae',
    client: 'Formação Sebrae · Customer Success',
    segment: 'Qualificação Oficial · Roberto Silva Junior',
    resultHeadline: 'Atendimento orientado ao sucesso do cliente, da concepção à publicação.',
    summary:
      'Certificação concluída pelo Sebrae (carga horária de 10 horas, turma 09/2026) estruturando jornada do cliente, métricas e acompanhamento contínuo para garantir clareza e retorno em cada entrega.',
    deliverableNote: 'Certificado verificado · Emissão oficial Sebrae',
    hasCertificateAction: true,
  },
];
