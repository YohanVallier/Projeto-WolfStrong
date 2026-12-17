import {
  ArrowRight,
  ChevronDown,
  ExternalLink,
  Instagram,
  MessageCircle,
  Search,
  SlidersHorizontal,
  Sparkles,
  Tag,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import BestSellersCarousel from '../components/home/BestSellersCarousel';
import HeroCarousel from '../components/home/HeroCarousel';
import InstagramSpotlight from '../components/home/InstagramSpotlight';
import ProductCard from '../components/ProductCard';
import {
  bestSellerSlugs,
  heroBottomRightSlides,
  heroMainSlides,
  heroTopRightSlides,
  instagramSlides,
} from '../data/curatedMedia';
import { catalog, categories, siteInfo } from '../data/data';
import type {
  CategorySlug,
  GenderFilter,
  Product,
  SortOption,
} from '../types/catalog';
import { filterAndSortProducts } from '../utils/catalog';

interface HomePageProps {
  onQuickView: (product: Product) => void;
}

const GENDER_OPTIONS: Array<{ value: GenderFilter; label: string }> = [
  { value: 'todos', label: 'Todos' },
  { value: 'feminino', label: 'Feminino' },
  { value: 'masculino', label: 'Masculino' },
  { value: 'unissex', label: 'Unissex' },
];

export default function HomePage({ onQuickView }: HomePageProps) {
  const [genderFilter, setGenderFilter] = useState<GenderFilter>('todos');
  const [categoryFilter, setCategoryFilter] = useState<CategorySlug | 'todas'>('todas');
  const [onlyOnSale, setOnlyOnSale] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [openFaqIndex, setOpenFaqIndex] = useState<number>(0);

  const onSaleProducts = useMemo(
    () =>
      catalog
        .filter((p) => p.isOnSale)
        .sort((a, b) => b.discountPercent - a.discountPercent),
    []
  );

  const minDiscount = useMemo(
    () =>
      onSaleProducts.length > 0
        ? Math.min(...onSaleProducts.map((p) => p.discountPercent))
        : 0,
    [onSaleProducts]
  );

  const maxDiscount = useMemo(
    () =>
      onSaleProducts.length > 0
        ? Math.max(...onSaleProducts.map((p) => p.discountPercent))
        : 0,
    [onSaleProducts]
  );

  const filteredProducts = useMemo(
    () =>
      filterAndSortProducts(catalog, {
        gender: genderFilter,
        category: categoryFilter,
        onlyOnSale,
        query: searchQuery,
        sort: sortBy,
      }),
    [genderFilter, categoryFilter, onlyOnSale, searchQuery, sortBy]
  );

  const hasActiveFilters =
    genderFilter !== 'todos' ||
    categoryFilter !== 'todas' ||
    onlyOnSale ||
    searchQuery.trim() !== '';

  const resetFilters = () => {
    setGenderFilter('todos');
    setCategoryFilter('todas');
    setOnlyOnSale(false);
    setSearchQuery('');
    setSortBy('featured');
  };

  return (
    <div>
      {/* 1. HERO COM FOTOS ROTATIVAS */}
      <section className="border-b border-[#BFBFBF] bg-[#F2F4F7]">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Hero Copy Column */}
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 border border-[#BFBFBF] bg-[#FFFFFF] px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#000000]">
                <Sparkles className="h-3.5 w-3.5 text-[#000000]" />
                Coleção Oficial · {catalog.length} Peças no Catálogo
              </div>

              <h1 className="mt-5 font-display text-5xl font-extrabold uppercase leading-[0.92] tracking-tight text-[#000000] sm:text-6xl lg:text-[74px]">
                Conforto para acompanhar o seu ritmo.
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#000000] sm:text-lg">
                {siteInfo.tagline}
              </p>

              {/* Dual CTAs */}
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  to="/colecao/todos"
                  className="inline-flex items-center justify-center gap-2.5 bg-[#0B2553] px-7 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#FFFFFF] transition-colors hover:bg-[#071A3C]"
                >
                  Explorar Coleção
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/colecao/ofertas"
                  className="inline-flex items-center justify-center gap-2 border border-[#DC2626] bg-[#FFFFFF] px-7 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#DC2626] transition-colors hover:bg-[#DC2626] hover:text-[#FFFFFF]"
                >
                  <Tag className="h-3.5 w-3.5" />
                  Ofertas até {maxDiscount}% OFF
                </Link>
              </div>

              {/* Architectural Key Facts */}
              <div className="mt-8 grid grid-cols-3 border border-[#BFBFBF] bg-[#FFFFFF]">
                <div className="border-r border-[#BFBFBF] p-3.5 sm:p-4">
                  <span className="block font-display text-2xl font-extrabold uppercase text-[#000000] sm:text-3xl">
                    5% OFF
                  </span>
                  <span className="text-[11px] font-medium text-[#000000]">
                    No pagamento via Pix
                  </span>
                </div>
                <div className="border-r border-[#BFBFBF] p-3.5 sm:p-4">
                  <span className="block font-display text-2xl font-extrabold uppercase text-[#DC2626] sm:text-3xl">
                    {onSaleProducts.length} Peças
                  </span>
                  <span className="text-[11px] font-medium text-[#000000]">
                    Com{' '}
                    <strong className="font-bold text-[#DC2626]">
                      {minDiscount}% a {maxDiscount}% OFF
                    </strong>
                  </span>
                </div>
                <div className="p-3.5 sm:p-4">
                  <span className="block font-display text-2xl font-extrabold uppercase text-[#000000] sm:text-3xl">
                    7 Dias
                  </span>
                  <span className="text-[11px] font-medium text-[#000000]">
                    Para troca ou devolução
                  </span>
                </div>
              </div>

              {/* Quick Category Links */}
              <div className="mt-6">
                <p className="mb-2.5 text-[10px] font-bold uppercase tracking-[0.2em] text-[#000000]">
                  Acesso rápido por linha
                </p>
                <div className="flex flex-wrap gap-2">
                  {categories.map((cat) => (
                    <Link
                      key={cat.slug}
                      to={`/colecao/${cat.slug}`}
                      className="border border-[#BFBFBF] bg-[#FFFFFF] px-3 py-1.5 text-xs font-medium text-[#000000] transition-colors hover:border-[#0B2553] hover:bg-[#0B2553] hover:text-[#FFFFFF]"
                    >
                      {cat.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            {/* Asymmetric Auto-Rotating Collage */}
            <div className="lg:col-span-6">
              <HeroCarousel
                mainSlides={heroMainSlides}
                topRightSlides={heroTopRightSlides}
                bottomRightSlides={heroBottomRightSlides}
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. OFERTAS REAIS — PRIMEIRA SEÇÃO LOGO APÓS O HERO */}
      <section
        id="ofertas-reais"
        className="border-b border-[#BFBFBF] bg-[#FFFFFF]"
      >
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 border-b border-[#BFBFBF] pb-6 md:flex-row md:items-end">
            <div>
              <div className="inline-flex items-center gap-2 bg-[#DC2626] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-[#FFFFFF]">
                <Tag className="h-3 w-3 text-[#FFFFFF]" />
                Seleção Verificada · {onSaleProducts.length} Peças
              </div>
              <h2 className="mt-3 font-display text-4xl font-extrabold uppercase tracking-tight text-[#000000] sm:text-5xl">
                Ofertas Reais —{' '}
                <span className="text-[#DC2626]">
                  {minDiscount}% a {maxDiscount}% OFF
                </span>
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-[#000000]">
                Peças selecionadas com desconto real sobre o valor original,
                acumulando 5% OFF adicional no Pix.
              </p>
            </div>
            <Link
              to="/colecao/ofertas"
              className="inline-flex shrink-0 items-center gap-2 border border-[#0B2553] bg-[#0B2553] px-5 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-[#FFFFFF] transition-colors hover:border-[#071A3C] hover:bg-[#071A3C]"
            >
              Ver Página de Ofertas
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
            {onSaleProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onQuickView={onQuickView}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 3. TODAS AS LINHAS DO CATÁLOGO — CARROSSEL DE MAIS VENDIDAS */}
      <section
        id="mais-vendidas"
        className="border-b border-[#BFBFBF] bg-[#F2F4F7]"
      >
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#000000]">
                Mais Vendidas · Seleção Destaque
              </p>
              <h2 className="mt-1 font-display text-4xl font-extrabold uppercase tracking-tight text-[#000000] sm:text-5xl">
                Todas as Linhas do Catálogo
              </h2>
            </div>
            <Link
              to="/colecao/todos"
              className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-[#000000] underline underline-offset-4 hover:opacity-75"
            >
              Ver catálogo completo ({catalog.length})
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-8">
            <BestSellersCarousel
              products={catalog}
              bestSellerSlugs={bestSellerSlugs}
              onQuickView={onQuickView}
            />
          </div>
        </div>
      </section>

      {/* 4. INTERACTIVE FILTERABLE SHOWCASE */}
      <section
        id="vitrine-completa"
        className="border-b border-[#BFBFBF] bg-[#FFFFFF]"
      >
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#000000]">
                Vitrine Interativa
              </p>
              <h2 className="mt-1 font-display text-4xl font-extrabold uppercase tracking-tight text-[#000000] sm:text-5xl">
                Explore o Catálogo Completo
              </h2>
            </div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#000000]">
              Exibindo{' '}
              <span className="font-bold text-[#000000]">
                {filteredProducts.length}
              </span>{' '}
              de {catalog.length} peças
            </p>
          </div>

          {/* Filter Toolbar */}
          <div className="mt-8 space-y-4 border border-[#BFBFBF] bg-[#F2F4F7] p-4 sm:p-5">
            {/* Top row: Gender Tabs + Search + Sort */}
            <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
              {/* Gender filter */}
              <div
                className="flex flex-wrap items-center gap-1.5"
                role="group"
                aria-label="Filtrar por gênero"
              >
                {GENDER_OPTIONS.map((opt) => {
                  const active = genderFilter === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => setGenderFilter(opt.value)}
                      className={`border px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition-colors ${
                        active
                          ? 'border-[#0B2553] bg-[#0B2553] text-[#FFFFFF]'
                          : 'border-[#BFBFBF] bg-[#FFFFFF] text-[#000000] hover:border-[#0B2553]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}

                <button
                  type="button"
                  onClick={() => setOnlyOnSale((prev) => !prev)}
                  className={`inline-flex items-center gap-1.5 border px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition-colors ${
                    onlyOnSale
                      ? 'border-[#DC2626] bg-[#DC2626] text-[#FFFFFF]'
                      : 'border-[#DC2626] bg-[#FFFFFF] text-[#DC2626] hover:bg-[#DC2626] hover:text-[#FFFFFF]'
                  }`}
                >
                  <Tag className="h-3.5 w-3.5" />
                  Apenas Ofertas ({onSaleProducts.length})
                </button>
              </div>

              {/* Search & Sort */}
              <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
                <div className="relative flex-1 sm:w-64">
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#000000]" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Buscar peça ou cor..."
                    aria-label="Filtrar peças no catálogo"
                    className="h-10 w-full border border-[#BFBFBF] bg-[#FFFFFF] pl-9 pr-3 text-xs text-[#000000] placeholder:text-[#000000]/60 focus:border-[#0B2553] focus:outline-none"
                  />
                </div>

                <div className="flex items-center gap-2">
                  <SlidersHorizontal className="h-4 w-4 shrink-0 text-[#000000]" />
                  <div className="relative">
                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value as SortOption)}
                      aria-label="Ordenar peças"
                      className="h-10 appearance-none border border-[#BFBFBF] bg-[#FFFFFF] py-2.5 pl-3 pr-8 text-xs font-semibold uppercase leading-[1.15] tracking-wider text-[#000000] focus:border-[#0B2553] focus:outline-none"
                    >
                      <option value="featured">Destaques</option>
                      <option value="discount">Maior desconto</option>
                      <option value="price-asc">Menor preço</option>
                      <option value="price-desc">Maior preço</option>
                    </select>
                    <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#000000]" />
                  </div>
                </div>
              </div>
            </div>

            {/* Category pills row */}
            <div className="flex flex-wrap items-center gap-2 border-t border-[#BFBFBF] pt-3.5">
              <button
                type="button"
                onClick={() => setCategoryFilter('todas')}
                className={`border px-3 py-1.5 text-xs font-medium transition-colors ${
                  categoryFilter === 'todas'
                    ? 'border-[#0B2553] bg-[#0B2553] text-[#FFFFFF]'
                    : 'border-[#BFBFBF] bg-[#FFFFFF] text-[#000000] hover:border-[#0B2553]'
                }`}
              >
                Todas as Categorias
              </button>
              {categories.map((cat) => {
                const active = categoryFilter === cat.slug;
                return (
                  <button
                    key={cat.slug}
                    type="button"
                    onClick={() => setCategoryFilter(cat.slug)}
                    className={`border px-3 py-1.5 text-xs font-medium transition-colors ${
                      active
                        ? 'border-[#0B2553] bg-[#0B2553] text-[#FFFFFF]'
                        : 'border-[#BFBFBF] bg-[#FFFFFF] text-[#000000] hover:border-[#0B2553]'
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}

              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="ml-auto text-xs font-semibold text-[#000000] underline underline-offset-4 hover:opacity-75"
                >
                  Limpar filtros
                </button>
              )}
            </div>
          </div>

          {/* Product Grid */}
          {filteredProducts.length === 0 ? (
            <div className="mt-8 border border-[#BFBFBF] bg-[#F2F4F7] p-12 text-center">
              <p className="font-display text-3xl font-extrabold uppercase text-[#000000]">
                Nenhuma peça corresponde aos filtros
              </p>
              <p className="mt-2 text-sm text-[#000000]">
                Ajuste a combinação de gênero, categoria ou termo de busca.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-5 bg-[#0B2553] px-6 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-[#FFFFFF] transition-colors hover:bg-[#071A3C]"
              >
                Mostrar todo o catálogo
              </button>
            </div>
          ) : (
            <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onQuickView={onQuickView}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 5. BALANCED 2-COLUMN EDITORIAL STORY SPLIT */}
      <section className="border-b border-[#BFBFBF] bg-[#F2F4F7]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-stretch border border-[#BFBFBF] bg-[#FFFFFF] lg:grid-cols-12">
            {/* Image Column */}
            <div className="lg:col-span-6">
              <div className="h-full min-h-[380px] overflow-hidden bg-[#F2F4F7]">
                <img
                  src={siteInfo.banners.editorialSplit}
                  alt="Wolf Strong — Moda fitness dentro e fora da academia"
                  loading="lazy"
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </div>

            {/* Content Column */}
            <div className="flex flex-col justify-between p-8 sm:p-10 lg:col-span-6 lg:p-14">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#000000]">
                  Essência Wolf Strong
                </p>
                <h2 className="mt-3 font-display text-4xl font-extrabold uppercase leading-[0.95] tracking-tight text-[#000000] sm:text-5xl">
                  Conforto, Durabilidade e Estilo Dentro e Fora da Academia.
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-[#000000] sm:text-base">
                  {siteInfo.tagline} Cada peça da nossa coleção traz cores,
                  tamanhos e valores atualizados para que você escolha com
                  clareza antes de finalizar o seu pedido.
                </p>

                <div className="mt-8 grid grid-cols-1 gap-4 border-t border-[#BFBFBF] pt-6 sm:grid-cols-2">
                  {siteInfo.benefits.map((item) => (
                    <div key={item.title}>
                      <h3 className="font-sans text-xs font-bold uppercase tracking-[0.14em] text-[#000000]">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#000000]">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-3 border-t border-[#BFBFBF] pt-6">
                <Link
                  to="/colecao/todos"
                  className="inline-flex items-center gap-2 bg-[#0B2553] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.15em] text-[#FFFFFF] transition-colors hover:bg-[#071A3C]"
                >
                  Explorar Catálogo
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={siteInfo.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-[#BFBFBF] bg-[#F2F4F7] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.15em] text-[#000000] transition-colors hover:border-[#0B2553] hover:bg-[#FFFFFF]"
                >
                  <MessageCircle className="h-4 w-4" />
                  Falar no WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. INSTAGRAM SPOTLIGHT (@wolfstrong_moda) — ROTATING PHOTO + HOVER FOCUS */}
      <section className="border-b border-[#BFBFBF] bg-[#FFFFFF]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-8 border border-[#BFBFBF] bg-[#F2F4F7] p-6 sm:p-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-[#000000]">
                <Instagram className="h-4 w-4" />
                Comunidade Oficial
              </div>
              <h2 className="mt-2 font-display text-4xl font-extrabold uppercase tracking-tight text-[#000000] sm:text-5xl">
                Acompanhe {siteInfo.instagramHandle}
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#000000] sm:text-base">
                Novos drops, combinações de conjuntos, provadores reais e
                bastidores da coleção Wolf Strong direto no nosso perfil oficial.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={siteInfo.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#0B2553] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.15em] text-[#FFFFFF] transition-colors hover:bg-[#071A3C]"
                >
                  <Instagram className="h-4 w-4" />
                  Seguir {siteInfo.instagramHandle}
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
                <a
                  href={siteInfo.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-[#BFBFBF] bg-[#FFFFFF] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.15em] text-[#000000] transition-colors hover:border-[#0B2553]"
                >
                  <MessageCircle className="h-4 w-4 text-[#000000]" />
                  Falar no WhatsApp
                </a>
              </div>
            </div>

            <div className="flex justify-center lg:col-span-5 lg:justify-end">
              <InstagramSpotlight
                slides={instagramSlides}
                instagramUrl={siteInfo.instagramUrl}
                instagramHandle={siteInfo.instagramHandle}
              />
            </div>
          </div>
        </div>
      </section>

      {/* 7. BENEFITS STRIP + FAQ ACCORDION */}
      <section className="bg-[#F2F4F7]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          {/* Benefits Strip */}
          <div className="grid grid-cols-1 border border-[#BFBFBF] bg-[#FFFFFF] sm:grid-cols-2 lg:grid-cols-4">
            {siteInfo.benefits.map((benefit, idx) => (
              <div
                key={benefit.title}
                className={`p-6 ${
                  idx < siteInfo.benefits.length - 1
                    ? 'border-b border-[#BFBFBF] lg:border-b-0 lg:border-r'
                    : ''
                }`}
              >
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#000000]">
                  0{idx + 1} · Condição Oficial
                </span>
                <h3 className="mt-2 font-sans text-sm font-bold uppercase tracking-wide text-[#000000]">
                  {benefit.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#000000]">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>

          {/* FAQ 2-column block */}
          <div className="mt-12 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#000000]">
                Dúvidas Frequentes
              </p>
              <h2 className="mt-1 font-display text-4xl font-extrabold uppercase tracking-tight text-[#000000]">
                Perguntas Sobre Compra, Troca e Grade
              </h2>

              <div className="mt-6 space-y-3">
                {siteInfo.faq.map((item, idx) => {
                  const isOpen = openFaqIndex === idx;
                  return (
                    <div
                      key={item.question}
                      className="border border-[#BFBFBF] bg-[#FFFFFF]"
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                        aria-expanded={isOpen}
                        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                      >
                        <span className="text-sm font-semibold text-[#000000]">
                          {item.question}
                        </span>
                        <ChevronDown
                          className={`h-4 w-4 shrink-0 text-[#000000] transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <div className="border-t border-[#BFBFBF] px-5 py-4 text-sm leading-relaxed text-[#000000]">
                          {item.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-4 border border-[#BFBFBF] bg-[#FFFFFF] p-4">
                <p className="text-xs text-[#000000]">
                  Precisa confirmar medidas em cm ou prazo pelo CEP?
                </p>
                <a
                  href={siteInfo.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#000000] underline underline-offset-4 hover:opacity-75"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp {siteInfo.whatsappDisplay}
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden border border-[#BFBFBF] bg-[#FFFFFF]">
                <div className="aspect-[3/4] w-full overflow-hidden">
                  <img
                    src={siteInfo.banners.faq}
                    alt="Atendimento Wolf Strong"
                    loading="lazy"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div className="border-t border-[#BFBFBF] bg-[#FFFFFF] px-5 py-3.5">
                  <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#000000]">
                    Suporte Direto
                  </span>
                  <p className="mt-0.5 text-xs text-[#000000]">
                    Atendimento humano via WhatsApp{' '}
                    <strong className="text-[#000000]">
                      {siteInfo.whatsappDisplay}
                    </strong>{' '}
                    para tirar dúvidas sobre medidas, entrega e pedidos.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
