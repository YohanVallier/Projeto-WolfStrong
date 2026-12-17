export type Gender = 'feminino' | 'masculino' | 'unissex';

export type GenderFilter = 'todos' | Gender;

export type CategorySlug =
  | 'tops'
  | 'camisetas-regatas'
  | 'conjuntos-macacoes'
  | 'calcas-leggings'
  | 'shorts-bermudas'
  | 'acessorios';

export type SortOption = 'featured' | 'discount' | 'price-asc' | 'price-desc';

export interface ProductVariant {
  id: number;
  size: string;
  color: string;
  available: boolean;
  stock: number;
  image: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  categorySlug: CategorySlug;
  categoryLabel: string;
  gender: Gender;
  price: number;
  priceFormatted: string;
  compareAtPrice: number | null;
  compareAtPriceFormatted: string | null;
  discountPercent: number;
  pixPrice: number;
  pixPriceFormatted: string;
  installmentsText: string | null;
  officialUrl: string;
  defaultImage: string;
  images: string[];
  variants: ProductVariant[];
  availableSizes: string[];
  availableColors: string[];
  isFeatured: boolean;
  isOnSale: boolean;
  hasStock: boolean;
}

export interface Category {
  slug: CategorySlug;
  label: string;
  description: string;
  image: string;
  officialUrl: string;
}

export interface BenefitItem {
  title: string;
  description: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface SiteBanners {
  heroEditorial: string;
  heroSecondary: string;
  heroMen: string;
  editorialSplit: string;
  instagram: string;
  faq: string;
}

export interface SiteInfo {
  brandName: string;
  tagline: string;
  cnpj: string;
  officialStoreUrl: string;
  officialPrivacyUrl: string;
  officialContactUrl: string;
  instagramHandle: string;
  instagramUrl: string;
  whatsappNumber: string;
  whatsappDisplay: string;
  whatsappUrl: string;
  phoneHref: string;
  email: string;
  logo: string;
  favicon: string;
  banners: SiteBanners;
  paymentBadges: string[];
  shippingBadges: string[];
  benefits: BenefitItem[];
  faq: FaqItem[];
}
