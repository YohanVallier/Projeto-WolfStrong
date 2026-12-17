export interface HeroSlide {
  image: string;
  alt: string;
  eyebrow: string;
  title: string;
  to: string;
}

export interface InstagramSlide {
  image: string;
  alt: string;
  caption: string;
}

export const heroMainSlides: HeroSlide[] = [
  {
    image: './assets/categories/macaquinhos-conjuntos.webp',
    alt: 'Modelo vestindo macaquinho Wolf Strong em treino ao ar livre',
    eyebrow: 'Coleção Exclusiva',
    title: 'Macaquinhos & Conjuntos',
    to: '/colecao/conjuntos-macacoes',
  },
  {
    image: './assets/products/conjunto-luna-top-1-em-vendas-top-e-short__img_6330-1c5ce8d9526008333a17641663939427-1024-1024.webp',
    alt: 'Modelo sorrindo ao ar livre vestindo Conjunto Luna Wolf Strong',
    eyebrow: 'Top 1 em Vendas',
    title: 'Conjunto Luna Performance',
    to: '/produto/conjunto-luna-top-1-em-vendas-top-e-short',
  },
  {
    image: './assets/products/jaqueta-uv50-118zd__img_4637-75f053f92bcb49a6e217853590432567-1024-1024.webp',
    alt: 'Modelo vestindo Jaqueta UV50 Rise branca Wolf Strong',
    eyebrow: 'Proteção Solar UV50+',
    title: 'Jaqueta UV50 Rise',
    to: '/produto/jaqueta-uv50-118zd',
  },
  {
    image: './assets/products/regata-ribana-premium__20260711_0076-bd3164da571b43cac917916579927750-1024-1024.webp',
    alt: 'Modelo masculino ao ar livre vestindo Regata Ribana Axis preta Wolf Strong',
    eyebrow: 'Linha Masculina',
    title: 'Regata Ribana Axis',
    to: '/produto/regata-ribana-premium',
  },
  {
    image: './assets/products/calca-legging-detalhada-bolso-faca-t9jx1__whatsapp-image-2026-06-18-at-23-44-36-3-285176bf5afc98a87017818385164904-1024-1024.webp',
    alt: 'Modelo vestindo top branco Wolf Strong e Calça Legging Detalhada Sport azul marinho',
    eyebrow: 'Alta Compressão',
    title: 'Legging Detalhada Sport',
    to: '/produto/calca-legging-detalhada-bolso-faca-t9jx1',
  },
];

export const heroTopRightSlides: HeroSlide[] = [
  {
    image: './assets/categories/tops.webp',
    alt: 'Modelo vestindo top preto Wolf Strong com faixa esportiva',
    eyebrow: 'Linha Feminina',
    title: 'Tops de Sustentação',
    to: '/colecao/tops',
  },
  {
    image: './assets/products/top-alca-bordado-fresh-131gc__img_57de527e-f548c9e595b949786217818753328916-1024-1024.webp',
    alt: 'Modelo vestindo Top Cropped Fresh branco bordado Wolf Strong',
    eyebrow: 'Destaque Feminino',
    title: 'Top Cropped Fresh',
    to: '/produto/top-alca-bordado-fresh-131gc',
  },
  {
    image: './assets/products/macaquinho-lux-colecao-exclusiva__img_7205-57bf23893244da9f1717854580146390-1024-1024.webp',
    alt: 'Modelo vestindo Macaquinho Lux preto Wolf Strong',
    eyebrow: 'Modelagem Anatômica',
    title: 'Macaquinho Lux',
    to: '/produto/macaquinho-lux-colecao-exclusiva',
  },
  {
    image: './assets/products/macacao-flare-1tugn__untitled-design-d00cc18b8f7bd0035817818744780769-1024-1024.webp',
    alt: 'Modelo vestindo Macacão Flare Niva marrom Wolf Strong',
    eyebrow: 'Caimento Impecável',
    title: 'Macacão Flare Niva',
    to: '/produto/macacao-flare-1tugn',
  },
];

export const heroBottomRightSlides: HeroSlide[] = [
  {
    image: './assets/categories/camisas-regatas.webp',
    alt: 'Modelo masculino vestindo camiseta esportiva verde oliva Wolf Strong',
    eyebrow: 'Linha Masculina',
    title: 'Performance & Dry Fit',
    to: '/colecao/masculino',
  },
  {
    image: './assets/products/camisa-raglan-hardpro-1l9qe__chatgpt-image-1-de-jul-de-2026-16_22_39-3153d5bb60dce14d6617829339195195-1024-1024.webp',
    alt: 'Modelo masculino vestindo Camisa Raglan HardPro preta Wolf Strong',
    eyebrow: 'Treino Pesado',
    title: 'Camisa Raglan HardPro',
    to: '/produto/camisa-raglan-hardpro-1l9qe',
  },
  {
    image: './assets/products/camisa-manga-longa-com-protecao-uv-protecao-e-conforto-ao-ar-livre__20260711_0293-43b93295552cb4ab2d17916594783888-1024-1024.webp',
    alt: 'Modelo masculino ao ar livre vestindo Camisa Manga Longa Rush azul marinho',
    eyebrow: 'Proteção UV50',
    title: 'Camisa Manga Longa Rush',
    to: '/produto/camisa-manga-longa-com-protecao-uv-protecao-e-conforto-ao-ar-livre',
  },
  {
    image: './assets/products/short-exclusivo-masculino__20260711_0193-f718c610458e43bb1f17916583477261-1024-1024.webp',
    alt: 'Modelo masculino ao ar livre vestindo Shorts Fit Sprint preto Wolf Strong',
    eyebrow: 'Mobilidade Total',
    title: 'Shorts Fit Sprint',
    to: '/produto/short-exclusivo-masculino',
  },
];

export const instagramSlides: InstagramSlide[] = [
  {
    image: './assets/banners/instagram-banner.webp',
    alt: 'Modelo sorrindo vestindo Jaqueta UV50 branca e legging preta Wolf Strong',
    caption: 'Bastidores, caimento real e novidades no @wolfstrong_moda',
  },
  {
    image: './assets/banners/editorial-split.webp',
    alt: 'Duas modelos sentadas vestindo peças esportivas Wolf Strong',
    caption: 'Conforto e performance dentro e fora da academia',
  },
  {
    image: './assets/products/conjunto-luna-top-1-em-vendas-top-e-short__dsc_0967-8f8b4f1bf97d14239417612633253819-1024-1024.webp',
    alt: 'Modelo ao ar livre vestindo Conjunto Luna com elástico Wolf Strong',
    caption: 'Conjunto Luna — o #1 em vendas da comunidade Wolf Strong',
  },
  {
    image: './assets/products/regata-ribana-premium__20260711_0203-3e9b5a90fb7deed28817916579915905-1024-1024.webp',
    alt: 'Modelo masculino sorrindo ao ar livre vestindo Regata Ribana Axis azul marinho',
    caption: 'Linha masculina com corte anatômico para treino intenso',
  },
  {
    image: './assets/products/top-alca-bordado-aura-fufgs__whatsapp-image-2026-06-18-at-23-44-36-1-5a383ad3dfb584333d17818382905546-1024-1024.webp',
    alt: 'Modelo vestindo Top Alça Bordado Aura preto com logo Wolf Strong',
    caption: 'Acabamento bordado, sustentação firme e zero transparência',
  },
];

export const bestSellerSlugs: string[] = [
  'conjunto-luna-top-1-em-vendas-top-e-short',
  'macaquinho-lux-colecao-exclusiva',
  'top-alca-bordado-aura-fufgs',
  'regata-ribana-premium',
  'calca-legging-detalhada-bolso-faca-t9jx1',
  'short-exclusivo-masculino',
  'jaqueta-uv50-118zd',
  'camisa-raglan-hardpro-1l9qe',
  'macacao-flare-1tugn',
];
