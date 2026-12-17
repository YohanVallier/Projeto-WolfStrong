import {
  ArrowLeft,
  ChevronDown,
  Search,
  SlidersHorizontal,
  Tag,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { catalog, categories } from '../data/data';
import type {
  Category,
  CategorySlug,
  GenderFilter,
  Product,
  SortOption,
} from '../types/catalog';
import { filterAndSortProducts } from '../utils/catalog';

interface CollectionPageProps {
  onQuickView: (product: Product) => void;
}

interface CollectionMeta {
  title: string;
  eyebrow: string;
  description: string;
  initialGender: GenderFilter;
  initialCategory: CategorySlug | 'todas';
  initialOnSale: boolean;
  isValid: boolean;
}

const GENDER_TABS: Array<{ value: GenderFilter; label: string }> = [
  { value: 'todos', label: 'Todos' },
  { value: 'feminino', label: 'Feminino' },
  { value: 'masculino', label: 'Masculino' },
  { value: 'unissex', label: 'Unissex' },
];

function resolveCollectionMeta(slug: string | undefined): CollectionMeta {
  const s = slug ?? 'todos';
  if (s === 'todos') {
    return {
      title: 'Coleção Completa',
      eyebrow: `Catálogo Wolf Strong · ${catalog.length} Peças`,
      description:
        'Todas as peças disponíveis na curadoria Wolf Strong com preços atualizados, 5% OFF no Pix e envio para todo o Brasil.',
      initialGender: 'todos',
      initialCategory: 'todas',
      initialOnSale: false,
      isValid: true,
    };
  }
  if (s === 'ofertas') {
    const saleCount = catalog.filter((p) => p.isOnSale).length;
    return {
      title: 'Ofertas Reais',
      eyebrow: `${saleCount} Peças com Desconto Verificado`,
      description:
        'Seleção com descontos reais de 28% a 49% OFF em peças selecionadas, acumulando 5% OFF no Pix.',
      initialGender: 'todos',
      initialCategory: 'todas',
      initialOnSale: true,
      isValid: true,
    };
  }
  if (s === 'feminino') {
    return {
      title: 'Linha Feminina',
      eyebrow: 'Performance & Sustentação',
      description:
        'Tops, conjuntos, macaquinhos, calças leggings, shorts e jaquetas UV50 desenhados para treino e uso diário.',
      initialGender: 'feminino',
      initialCategory: 'todas',
      initialOnSale: false,
      isValid: true,
    };
  }
  if (s === 'masculino') {
    return {
      title: 'Linha Masculina',
      eyebrow: 'Treino Pesado & Mobilidade',
      description:
        'Regatas ribana, camisetas dry fit, manga longa com proteção UV e shorts masculinos de alta durabilidade.',
      initialGender: 'masculino',
      initialCategory: 'todas',
      initialOnSale: false,
      isValid: true,
    };
  }
  if (s === 'unissex') {
    return {
      title: 'Linha Unissex',
      eyebrow: 'Acessórios & Essenciais',
      description: 'Peças unissex Wolf Strong para foco e conforto durante o treino.',
      initialGender: 'unissex',
      initialCategory: 'todas',
      initialOnSale: false,
      isValid: true,
    };
  }

  const matchedCategory: Category | undefined = categories.find(
    (c) => c.slug === s
  );
  if (matchedCategory) {
    return {
      title: matchedCategory.label,
      eyebrow: 'Categoria Wolf Strong',
      description: matchedCategory.description,
      initialGender: 'todos',
      initialCategory: matchedCategory.slug,
      initialOnSale: false,
      isValid: true,
    };
  }

  return {
    title: 'Coleção não encontrada',
    eyebrow: 'Catálogo Wolf Strong',
    description:
      'A coleção solicitada não foi localizada. Explore todas as peças disponíveis abaixo.',
    initialGender: 'todos',
    initialCategory: 'todas',
    initialOnSale: false,
    isValid: false,
  };
}

export default function CollectionPage({ onQuickView }: CollectionPageProps) {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();

  const meta = useMemo(() => resolveCollectionMeta(slug), [slug]);

  const [genderFilter, setGenderFilter] = useState<GenderFilter>(meta.initialGender);
  const [categoryFilter, setCategoryFilter] = useState<CategorySlug | 'todas'>(
    meta.initialCategory
  );
  const [onlyOnSale, setOnlyOnSale] = useState<boolean>(meta.initialOnSale);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>(
    meta.initialOnSale ? 'discount' : 'featured'
  );

  useEffect(() => {
    setGenderFilter(meta.initialGender);
    setCategoryFilter(meta.initialCategory);
    setOnlyOnSale(meta.initialOnSale);
    setSearchQuery('');
    setSortBy(meta.initialOnSale ? 'discount' : 'featured');
  }, [meta]);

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

  const onSaleCount = useMemo(
    () => catalog.filter((p) => p.isOnSale).length,
    []
  );

  const resetFilters = () => {
    setGenderFilter('todos');
    setCategoryFilter('todas');
    setOnlyOnSale(false);
    setSearchQuery('');
    setSortBy('featured');
    if (!meta.isValid) {
      navigate('/colecao/todos');
    }
  };

  return (
    <div className="bg-[#F2F4F7]">
      {/* Header Banner */}
      <section className="border-b border-[#BFBFBF] bg-[#FFFFFF]">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-[#000000] hover:underline"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Voltar para Início
            </Link>
          </div>

          <div className="mt-6 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#000000]">
                {meta.eyebrow}
              </p>
              <h1 className="mt-1 font-display text-5xl font-extrabold uppercase leading-none tracking-tight text-[#000000] sm:text-6xl">
                {meta.title}
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#000000]">
                {meta.description}
              </p>
            </div>
            <div className="border border-[#BFBFBF] bg-[#F2F4F7] px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#000000]">
              {filteredProducts.length}{' '}
              {filteredProducts.length === 1 ? 'peça exibida' : 'peças exibidas'}
            </div>
          </div>

          {/* Quick Collection Switcher */}
          <div className="mt-6 flex flex-wrap gap-2 border-t border-[#BFBFBF]/70 pt-5">
            <Link
              to="/colecao/todos"
              className={`border px-3 py-1.5 text-xs font-semibold uppercase tracking-wider transition-colors ${
                slug === 'todos'
                  ? 'border-[#0B2553] bg-[#0B2553] text-white'
                  : 'border-[#BFBFBF] bg-[#F2F4F7] text-[#000000] hover:border-[#0B2553]'
              }`}
            >
              Todas ({catalog.length})
            </Link>
            <Link
              to="/colecao/ofertas"
              className={`border px-3 py-1.5 text-xs font-semibold uppercase tracking-wider transition-colors ${
                slug === 'ofertas'
                  ? 'border-[#DC2626] bg-[#DC2626] text-white'
                  : 'border-[#DC2626] bg-[#FFFFFF] text-[#DC2626] hover:bg-[#DC2626] hover:text-white'
              }`}
            >
              Ofertas ({onSaleCount})
            </Link>
            {categories.map((cat) => (
              <Link
                key={cat.slug}
                to={`/colecao/${cat.slug}`}
                className={`border px-3 py-1.5 text-xs font-medium transition-colors ${
                  slug === cat.slug
                    ? 'border-[#0B2553] bg-[#0B2553] text-white'
                    : 'border-[#BFBFBF] bg-[#FFFFFF] text-[#000000] hover:border-[#0B2553]'
                }`}
              >
                {cat.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Filter Toolbar & Product Grid */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="space-y-4 border border-[#BFBFBF] bg-[#FFFFFF] p-4 sm:p-5">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            {/* Gender Filter */}
            <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filtrar por gênero">
              {GENDER_TABS.map((tab) => (
                <button
                  key={tab.value}
                  type="button"
                  onClick={() => setGenderFilter(tab.value)}
                  className={`border px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition-colors ${
                    genderFilter === tab.value
                      ? 'border-[#0B2553] bg-[#0B2553] text-white'
                      : 'border-[#BFBFBF] bg-[#F2F4F7] text-[#000000] hover:border-[#0B2553]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}

              <button
                type="button"
                onClick={() => setOnlyOnSale((prev) => !prev)}
                className={`inline-flex items-center gap-1.5 border px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition-colors ${
                  onlyOnSale
                    ? 'border-[#DC2626] bg-[#DC2626] text-white'
                    : 'border-[#DC2626] bg-[#FFFFFF] text-[#DC2626] hover:bg-[#DC2626] hover:text-white'
                }`}
              >
                <Tag className="h-3.5 w-3.5" />
                Ofertas ({onSaleCount})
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
                  placeholder="Filtrar por peça ou cor..."
                  aria-label="Filtrar coleção"
                  className="h-10 w-full border border-[#BFBFBF] bg-[#F2F4F7] pl-9 pr-3 text-xs text-[#000000] placeholder:text-[#000000]/60 focus:border-[#0B2553] focus:bg-[#FFFFFF] focus:outline-none"
                />
              </div>

              <div className="flex items-center gap-2">
                <SlidersHorizontal className="h-4 w-4 shrink-0 text-[#000000]" />
                <div className="relative">
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as SortOption)}
                    aria-label="Ordenar coleção"
                    className="h-10 appearance-none border border-[#BFBFBF] bg-[#F2F4F7] py-2.5 pl-3 pr-8 text-xs font-semibold uppercase leading-[1.15] tracking-wider text-[#000000] focus:border-[#0B2553] focus:bg-[#FFFFFF] focus:outline-none"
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

          {/* Category filter pills */}
          <div className="flex flex-wrap items-center gap-2 border-t border-[#BFBFBF]/70 pt-3.5">
            <button
              type="button"
              onClick={() => setCategoryFilter('todas')}
              className={`border px-3 py-1.5 text-xs font-medium transition-colors ${
                categoryFilter === 'todas'
                  ? 'border-[#0B2553] bg-[#0B2553] text-white'
                  : 'border-[#BFBFBF] bg-[#FFFFFF] text-[#000000] hover:border-[#0B2553]'
              }`}
            >
              Todas as Categorias
            </button>
            {categories.map((cat) => (
              <button
                key={cat.slug}
                type="button"
                onClick={() => setCategoryFilter(cat.slug)}
                className={`border px-3 py-1.5 text-xs font-medium transition-colors ${
                  categoryFilter === cat.slug
                    ? 'border-[#0B2553] bg-[#0B2553] text-white'
                    : 'border-[#BFBFBF] bg-[#FFFFFF] text-[#000000] hover:border-[#0B2553]'
                }`}
              >
                {cat.label}
              </button>
            ))}
            {(genderFilter !== 'todos' ||
              categoryFilter !== 'todas' ||
              onlyOnSale ||
              searchQuery.trim() !== '') && (
              <button
                type="button"
                onClick={resetFilters}
                className="ml-auto text-xs font-semibold text-[#000000] underline underline-offset-4 hover:opacity-75"
              >
                Resetar filtros
              </button>
            )}
          </div>
        </div>

        {/* Grid */}
        {filteredProducts.length === 0 ? (
          <div className="mt-8 border border-[#BFBFBF] bg-[#FFFFFF] p-12 text-center">
            <p className="font-display text-3xl font-extrabold uppercase text-[#000000]">
              Nenhuma peça encontrada com estes filtros
            </p>
            <p className="mt-2 text-sm text-[#000000]">
              Limpe os filtros para visualizar todas as peças disponíveis.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-5 bg-[#0B2553] px-6 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-white hover:bg-[#071A3C]"
            >
              Ver todas as peças
            </button>
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-2 gap-3 sm:mt-8 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onQuickView={onQuickView}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
