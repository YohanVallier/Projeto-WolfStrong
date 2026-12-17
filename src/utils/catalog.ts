import { catalog, categories, siteInfo } from '../data/data';
import type {
  CategorySlug,
  Gender,
  GenderFilter,
  Product,
  ProductVariant,
  SortOption,
} from '../types/catalog';

const COLOR_HEX_MAP: Record<string, string> = {
  'Azul Marinho': '#162642',
  Cinza: '#8C8F94',
  'Azul Mesclado': '#4A6583',
  Preto: '#111113',
  Chumbo: '#43464B',
  Branco: '#FFFFFF',
  'Off White': '#F3EFE6',
  Bege: '#D6C7B2',
  Azul: '#254E96',
  Rosa: '#EFA5BC',
  'Malva (Verde Claro)': '#74B983',
  Malva: '#6BAE7A',
  Expresso: '#4B3327',
  'Azul Claro': '#7FA8D7',
  Vermelho: '#B91C1C',
  Marrom: '#6B442E',
  Pink: '#E11D74',
  'Padrão da foto': '#0B2553',
};

export function getColorHex(colorName: string): string {
  return COLOR_HEX_MAP[colorName] ?? '#0B2553';
}

export function isLightColor(colorName: string): boolean {
  return colorName === 'Branco' || colorName === 'Off White' || colorName === 'Bege';
}

export function getColorImage(product: Product, colorName: string): string {
  const variantWithImage = product.variants.find(
    (v) => v.color === colorName && Boolean(v.image)
  );
  return variantWithImage?.image ?? product.defaultImage;
}

export function getVariantAvailability(
  product: Product,
  size: string,
  color: string
): ProductVariant | undefined {
  return product.variants.find((v) => v.size === size && v.color === color);
}

export function isSizeAvailableForColor(
  product: Product,
  size: string,
  color: string
): boolean {
  const exact = getVariantAvailability(product, size, color);
  if (exact) return exact.available;
  return product.variants.some((v) => v.size === size && v.available);
}

export function isColorAvailable(product: Product, color: string): boolean {
  return product.variants.some((v) => v.color === color && v.available);
}

export function getDefaultSelectedColor(product: Product): string {
  const firstAvailable = product.variants.find((v) => v.available);
  if (firstAvailable) return firstAvailable.color;
  return product.availableColors[0] ?? 'Padrão da foto';
}

export function getDefaultSelectedSize(product: Product, color: string): string {
  const availableForColor = product.variants.find(
    (v) => v.color === color && v.available
  );
  if (availableForColor) return availableForColor.size;
  const anyAvailable = product.variants.find((v) => v.available);
  if (anyAvailable) return anyAvailable.size;
  return product.availableSizes[0] ?? 'Único';
}

export function getGenderLabel(gender: Gender): string {
  if (gender === 'feminino') return 'Feminino';
  if (gender === 'masculino') return 'Masculino';
  return 'Unissex';
}

export function getCategoryCount(categorySlug: CategorySlug): number {
  return catalog.filter((item) => item.categorySlug === categorySlug).length;
}

export function buildWhatsappProductUrl(
  product: Product,
  selectedColor?: string,
  selectedSize?: string
): string {
  const details = [
    `Olá, equipe Wolf Strong! Tenho interesse na peça "${product.name}"`,
    selectedColor ? `Cor: ${selectedColor}` : null,
    selectedSize ? `Tamanho: ${selectedSize}` : null,
    `(${product.priceFormatted} / ${product.pixPriceFormatted} no Pix).`,
    'Poderia confirmar medidas em cm e disponibilidade?',
  ]
    .filter(Boolean)
    .join(' · ');

  return `${siteInfo.whatsappUrl}?text=${encodeURIComponent(details)}`;
}

export function buildWhatsappGeneralUrl(customMessage: string): string {
  return `${siteInfo.whatsappUrl}?text=${encodeURIComponent(customMessage)}`;
}

export interface CatalogFilterOptions {
  gender?: GenderFilter;
  category?: CategorySlug | 'todas';
  onlyOnSale?: boolean;
  query?: string;
  sort?: SortOption;
}

export function filterAndSortProducts(
  items: Product[],
  options: CatalogFilterOptions
): Product[] {
  const {
    gender = 'todos',
    category = 'todas',
    onlyOnSale = false,
    query = '',
    sort = 'featured',
  } = options;

  const normalizedQuery = query.trim().toLowerCase();

  const filtered = items.filter((product) => {
    if (gender !== 'todos' && product.gender !== gender) return false;
    if (category !== 'todas' && product.categorySlug !== category) return false;
    if (onlyOnSale && !product.isOnSale) return false;
    if (normalizedQuery) {
      const searchable = [
        product.name,
        product.categoryLabel,
        product.gender,
        ...product.availableColors,
        ...product.availableSizes,
      ]
        .join(' ')
        .toLowerCase();
      if (!searchable.includes(normalizedQuery)) return false;
    }
    return true;
  });

  const sorted = [...filtered];
  sorted.sort((a, b) => {
    if (sort === 'discount') {
      if (b.discountPercent !== a.discountPercent) {
        return b.discountPercent - a.discountPercent;
      }
      return Number(b.hasStock) - Number(a.hasStock);
    }
    if (sort === 'price-asc') {
      return a.price - b.price;
    }
    if (sort === 'price-desc') {
      return b.price - a.price;
    }
    // 'featured': in-stock first, featured first, on-sale / original order
    if (a.hasStock !== b.hasStock) return Number(b.hasStock) - Number(a.hasStock);
    if (a.isFeatured !== b.isFeatured) return Number(b.isFeatured) - Number(a.isFeatured);
    return 0;
  });

  return sorted;
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  const sameCategory = catalog.filter(
    (p) => p.slug !== product.slug && p.categorySlug === product.categorySlug && p.hasStock
  );
  const sameGender = catalog.filter(
    (p) =>
      p.slug !== product.slug &&
      p.categorySlug !== product.categorySlug &&
      p.gender === product.gender &&
      p.hasStock
  );
  return [...sameCategory, ...sameGender].slice(0, limit);
}

export function getCatalogSizeMatrix(): Array<{
  categoryLabel: string;
  categorySlug: CategorySlug;
  sizes: string[];
}> {
  const order = ['P', 'M', 'G', 'GG', 'G1', 'XG', 'Único'];
  return categories.map((cat) => {
    const productsInCat = catalog.filter((p) => p.categorySlug === cat.slug);
    const sizeSet = new Set<string>();
    productsInCat.forEach((p) => p.availableSizes.forEach((s) => sizeSet.add(s)));
    const sizes = Array.from(sizeSet).sort(
      (a, b) => (order.indexOf(a) === -1 ? 99 : order.indexOf(a)) - (order.indexOf(b) === -1 ? 99 : order.indexOf(b))
    );
    return {
      categoryLabel: cat.label,
      categorySlug: cat.slug,
      sizes,
    };
  });
}

export const ALL_CATALOG_SIZES = ['P', 'M', 'G', 'GG', 'G1', 'XG', 'Único'] as const;
