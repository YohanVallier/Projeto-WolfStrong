import {
  ChevronLeft,
  ChevronRight,
  Eye,
  Flame,
  ShoppingBag,
} from 'lucide-react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import type { Product } from '../../types/catalog';
import {
  getColorHex,
  getColorImage,
  getGenderLabel,
  isLightColor,
} from '../../utils/catalog';

interface BestSellersCarouselProps {
  products: Product[];
  bestSellerSlugs: string[];
  onQuickView: (product: Product) => void;
}

interface BestSellerCardProps {
  product: Product;
  rank: number;
  isHovered: boolean;
  isDimmed: boolean;
  onHoverStart: () => void;
  onHoverEnd: () => void;
  onQuickView: (product: Product) => void;
}

function BestSellerCard({
  product,
  rank,
  isHovered,
  isDimmed,
  onHoverStart,
  onHoverEnd,
  onQuickView,
}: BestSellerCardProps) {
  const { addItem } = useCart();
  const [activeColor, setActiveColor] = useState<string>(
    product.availableColors[0] ?? 'Padrão da foto'
  );

  const displayedImage = getColorImage(product, activeColor);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!product.hasStock) return;
    addItem(product, {
      color: activeColor,
      size: product.availableSizes[0] ?? 'Único',
      quantity: 1,
      openDrawer: true,
    });
  };

  return (
    <article
      data-testid="bestseller-card"
      data-hovered={isHovered ? 'true' : 'false'}
      onMouseEnter={onHoverStart}
      onMouseLeave={onHoverEnd}
      className={`group relative flex h-full w-[calc(50%-6px)] shrink-0 snap-start flex-col border transition-all duration-300 ease-out sm:w-[295px] lg:w-[300px] ${
        isHovered
          ? 'z-20 -translate-y-2 scale-[1.02] border-[#0B2553] bg-[#0B2553] text-[#FFFFFF] shadow-[0_26px_54px_-12px_rgba(11,37,83,0.58)] ring-1 ring-[#BFBFBF]/75'
          : 'z-10 border-[#BFBFBF] bg-[#FFFFFF] text-[#000000] hover:z-20 hover:-translate-y-2 hover:scale-[1.02] hover:border-[#0B2553] hover:bg-[#0B2553] hover:text-[#FFFFFF] hover:shadow-[0_26px_54px_-12px_rgba(11,37,83,0.58)]'
      } ${isDimmed ? 'opacity-45 scale-[0.975] saturate-75' : 'opacity-100'}`}
    >
      {/* Media frame */}
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#F2F4F7]">
        <Link
          to={`/produto/${product.slug}`}
          className="block h-full w-full"
          aria-label={`Ver detalhes da peça mais vendida: ${product.name}`}
          draggable={false}
        >
          <img
            src={displayedImage}
            alt={`${product.name} - ${activeColor}`}
            loading="lazy"
            draggable={false}
            className={`h-full w-full object-cover object-top transition-all duration-500 ease-out ${
              isHovered
                ? 'scale-[1.07] brightness-[1.04] contrast-[1.04]'
                : 'scale-100 group-hover:scale-[1.07] group-hover:brightness-[1.04]'
            }`}
          />
        </Link>

        {/* Subtle bottom spotlight gradient on hover for dramatic seamless transition into navy card */}
        <div
          className={`pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0B2553]/85 via-[#0B2553]/30 to-transparent transition-opacity duration-300 ${
            isHovered ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
          }`}
        />

        {/* Top-left rank & discount badges (invert cleanly on hover) */}
        <div className="pointer-events-none absolute left-2 top-2 flex flex-col items-start gap-1 sm:left-3 sm:top-3 sm:gap-1.5">
          <span
            className={`inline-flex items-center gap-1 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-[0.12em] transition-colors duration-300 sm:px-2.5 sm:py-1 sm:text-[10px] sm:tracking-[0.14em] ${
              isHovered
                ? 'bg-[#FFFFFF] text-[#000000]'
                : 'bg-[#0B2553] text-[#FFFFFF] group-hover:bg-[#FFFFFF] group-hover:text-[#000000]'
            }`}
          >
            <Flame
              className={`h-2.5 w-2.5 transition-colors duration-300 sm:h-3 sm:w-3 ${
                isHovered
                  ? 'text-[#000000]'
                  : 'text-[#BFBFBF] group-hover:text-[#000000]'
              }`}
            />
            Top {String(rank).padStart(2, '0')}
          </span>
          {product.isOnSale && product.discountPercent > 0 && (
            <span className="bg-[#DC2626] px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-[0.12em] text-[#FFFFFF] sm:px-2.5 sm:py-1 sm:text-[10px] sm:tracking-[0.14em]">
              -{product.discountPercent}% OFF
            </span>
          )}
        </div>

        {/* Quick View trigger */}
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            onQuickView(product);
          }}
          aria-label={`Espiar ${product.name}`}
          className={`absolute bottom-2 right-2 inline-flex items-center gap-1 border px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.1em] backdrop-blur-sm transition-all duration-300 sm:bottom-3 sm:right-3 sm:gap-1.5 sm:px-3 sm:py-1.5 sm:text-[11px] sm:tracking-[0.12em] ${
            isHovered
              ? 'border-[#FFFFFF] bg-[#FFFFFF] text-[#000000] hover:border-[#BFBFBF] hover:bg-[#F2F4F7]'
              : 'border-[#BFBFBF] bg-[#FFFFFF]/95 text-[#000000] group-hover:border-[#FFFFFF] group-hover:bg-[#FFFFFF] group-hover:text-[#000000]'
          }`}
        >
          <Eye className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
          <span className="hidden sm:inline">Espiar</span>
        </button>
      </div>

      {/* Inverted Text & Opaque Navy Spotlight Content Body */}
      <div className="flex flex-1 flex-col justify-between p-2.5 transition-colors duration-300 sm:p-4">
        <div>
          <div className="flex items-center justify-between gap-1.5 text-[9px] font-semibold uppercase tracking-[0.12em] sm:gap-2 sm:text-[10px] sm:tracking-[0.16em]">
            <span
              className={`truncate transition-colors duration-300 ${
                isHovered
                  ? 'text-[#BFBFBF]'
                  : 'text-[#000000] group-hover:text-[#BFBFBF]'
              }`}
            >
              {product.categoryLabel}
            </span>
            <span
              className={`hidden shrink-0 transition-colors duration-300 sm:inline ${
                isHovered
                  ? 'text-[#BFBFBF]'
                  : 'text-[#000000] group-hover:text-[#BFBFBF]'
              }`}
            >
              {getGenderLabel(product.gender)}
            </span>
          </div>

          <h3 className="mt-1 line-clamp-2 font-sans text-xs font-bold leading-snug sm:mt-1.5 sm:text-sm">
            <Link
              to={`/produto/${product.slug}`}
              draggable={false}
              className={`transition-colors duration-300 ${
                isHovered
                  ? 'text-[#FFFFFF]'
                  : 'text-[#000000] group-hover:text-[#FFFFFF]'
              }`}
            >
              {product.name}
            </Link>
          </h3>

          {/* Interactive color swatches */}
          <div className="mt-2 flex flex-wrap items-center gap-1 sm:mt-3 sm:gap-1.5">
            {product.availableColors.slice(0, 5).map((color) => {
              const isSelected = color === activeColor;
              return (
                <button
                  key={color}
                  type="button"
                  onMouseEnter={() => setActiveColor(color)}
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    setActiveColor(color);
                  }}
                  title={color}
                  aria-label={`Selecionar cor ${color} para ${product.name}`}
                  className={`flex h-4 w-4 items-center justify-center rounded-full transition-all sm:h-5 sm:w-5 ${
                    isSelected
                      ? isHovered
                        ? 'ring-1 ring-[#FFFFFF] ring-offset-1 ring-offset-[#0B2553] sm:ring-offset-2'
                        : 'ring-1 ring-[#000000] ring-offset-1 ring-offset-white group-hover:ring-[#FFFFFF] group-hover:ring-offset-[#0B2553] sm:ring-offset-2'
                      : 'hover:scale-110'
                  }`}
                >
                  <span
                    className={`h-3 w-3 rounded-full sm:h-3.5 sm:w-3.5 ${
                      isLightColor(color) ? 'border border-[#BFBFBF]' : ''
                    }`}
                    style={{ backgroundColor: getColorHex(color) }}
                  />
                </button>
              );
            })}
            <span
              className={`ml-0.5 hidden truncate text-[11px] transition-colors duration-300 sm:ml-1 sm:inline ${
                isHovered
                  ? 'text-[#BFBFBF]'
                  : 'text-[#000000] group-hover:text-[#BFBFBF]'
              }`}
            >
              {activeColor}
            </span>
          </div>
        </div>

        {/* Price & Actions */}
        <div
          className={`mt-2.5 border-t pt-2.5 transition-colors duration-300 sm:mt-4 sm:pt-3 ${
            isHovered
              ? 'border-[#BFBFBF]/35'
              : 'border-[#BFBFBF]/70 group-hover:border-[#BFBFBF]/35'
          }`}
        >
          <div className="flex flex-wrap items-baseline gap-x-1.5 gap-y-0.5 sm:gap-2">
            {product.compareAtPriceFormatted && (
              <span
                className={`text-[10px] line-through transition-colors duration-300 sm:text-xs ${
                  isHovered
                    ? 'text-[#BFBFBF]'
                    : 'text-[#000000]/70 group-hover:text-[#BFBFBF]'
                }`}
              >
                {product.compareAtPriceFormatted}
              </span>
            )}
            <span
              className={`text-sm font-bold transition-colors duration-300 sm:text-base ${
                product.isOnSale
                  ? isHovered
                    ? 'text-[#FF6B6B]'
                    : 'text-[#DC2626] group-hover:text-[#FF6B6B]'
                  : isHovered
                    ? 'text-[#FFFFFF]'
                    : 'text-[#000000] group-hover:text-[#FFFFFF]'
              }`}
            >
              {product.priceFormatted}
            </span>
          </div>

          <p
            className={`mt-0.5 text-[10px] font-semibold transition-colors duration-300 sm:text-xs ${
              product.isOnSale
                ? isHovered
                  ? 'text-[#FF6B6B]'
                  : 'text-[#DC2626] group-hover:text-[#FF6B6B]'
                : isHovered
                  ? 'text-[#FFFFFF]'
                  : 'text-[#000000] group-hover:text-[#FFFFFF]'
            }`}
          >
            {product.pixPriceFormatted}{' '}
            <span
              className={`font-normal transition-colors duration-300 ${
                isHovered
                  ? 'text-[#BFBFBF]'
                  : 'text-[#000000] group-hover:text-[#BFBFBF]'
              }`}
            >
              no Pix
            </span>
          </p>

          <div className="mt-2.5 flex items-center gap-1.5 sm:mt-3 sm:gap-2">
            {product.hasStock && (
              <button
                type="button"
                onClick={handleAddToCart}
                aria-label={`Adicionar ${product.name} ao carrinho`}
                className={`inline-flex w-full flex-1 items-center justify-center gap-1 border py-2 text-center text-[10px] font-semibold uppercase tracking-[0.1em] transition-colors duration-300 sm:gap-1.5 sm:text-[11px] sm:tracking-[0.12em] ${
                  isHovered
                    ? 'border-[#FFFFFF] bg-[#FFFFFF] text-[#000000] hover:border-[#BFBFBF] hover:bg-[#F2F4F7]'
                    : 'border-[#0B2553] bg-[#0B2553] text-[#FFFFFF] hover:bg-[#071A3C] group-hover:border-[#FFFFFF] group-hover:bg-[#FFFFFF] group-hover:text-[#000000]'
                }`}
              >
                <ShoppingBag className="h-3 w-3 shrink-0 sm:h-3.5 sm:w-3.5" />
                Adicionar
              </button>
            )}
            <Link
              to={`/produto/${product.slug}`}
              draggable={false}
              className={`items-center justify-center border px-3 py-2 text-center text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors duration-300 ${
                !product.hasStock ? 'inline-flex flex-1' : 'hidden shrink-0 sm:inline-flex'
              } ${
                isHovered
                  ? 'border-[#BFBFBF]/60 bg-transparent text-[#FFFFFF] hover:border-[#FFFFFF] hover:bg-[#FFFFFF]/10'
                  : 'border-[#0B2553] bg-[#FFFFFF] text-[#000000] hover:bg-[#F2F4F7] group-hover:border-[#BFBFBF]/60 group-hover:bg-transparent group-hover:text-[#FFFFFF]'
              }`}
            >
              Ver Peça
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function BestSellersCarousel({
  products,
  bestSellerSlugs,
  onQuickView,
}: BestSellersCarouselProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const dragStateRef = useRef({
    active: false,
    startX: 0,
    startScrollLeft: 0,
    moved: false,
  });

  // Resolve curated bestSellerSlugs against catalog, with featured in-stock fallback
  const bestSellers = useMemo(() => {
    const bySlug = new Map(products.map((p) => [p.slug, p]));
    const resolved: Product[] = [];
    const seen = new Set<string>();

    for (const slug of bestSellerSlugs) {
      const match = bySlug.get(slug);
      if (match && !seen.has(match.id)) {
        resolved.push(match);
        seen.add(match.id);
      }
    }

    if (resolved.length < 6) {
      const fallback = products.filter(
        (p) => p.hasStock && p.isFeatured && !seen.has(p.id)
      );
      for (const item of fallback) {
        resolved.push(item);
        seen.add(item.id);
        if (resolved.length >= 8) break;
      }
    }

    if (resolved.length === 0) {
      return products.slice(0, 8);
    }

    return resolved;
  }, [products, bestSellerSlugs]);

  const updateActiveSlideFromScroll = useCallback(() => {
    const el = trackRef.current;
    if (!el || bestSellers.length === 0) return;
    const maxScroll = Math.max(el.scrollWidth - el.clientWidth, 1);
    const ratio = Math.min(Math.max(el.scrollLeft / maxScroll, 0), 1);
    const idx = Math.round(ratio * Math.max(bestSellers.length - 1, 0));
    setActiveSlide(idx);
  }, [bestSellers.length]);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    const onScroll = () => updateActiveSlideFromScroll();
    el.addEventListener('scroll', onScroll, { passive: true });
    return () => el.removeEventListener('scroll', onScroll);
  }, [updateActiveSlideFromScroll]);

  const scrollByDirection = (direction: 'prev' | 'next') => {
    const el = trackRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 0) return;

    const stepPx =
      typeof window !== 'undefined' && window.innerWidth < 640
        ? el.clientWidth + 12
        : 316;

    if (direction === 'next') {
      if (el.scrollLeft >= maxScroll - 12) {
        el.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        el.scrollBy({ left: stepPx, behavior: 'smooth' });
      }
    } else {
      if (el.scrollLeft <= 12) {
        el.scrollTo({ left: maxScroll, behavior: 'smooth' });
      } else {
        el.scrollBy({ left: -stepPx, behavior: 'smooth' });
      }
    }
  };

  const scrollToIndex = (idx: number) => {
    const el = trackRef.current;
    if (!el || bestSellers.length <= 1) return;
    const maxScroll = Math.max(el.scrollWidth - el.clientWidth, 0);
    const target = (idx / (bestSellers.length - 1)) * maxScroll;
    el.scrollTo({ left: target, behavior: 'smooth' });
    setActiveSlide(idx);
  };

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = trackRef.current;
    if (!el) return;
    if ((e.target as HTMLElement).closest('button, a')) return;
    dragStateRef.current = {
      active: true,
      startX: e.pageX,
      startScrollLeft: el.scrollLeft,
      moved: false,
    };
    setIsDragging(true);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = trackRef.current;
    if (!el || !dragStateRef.current.active) return;
    const delta = e.pageX - dragStateRef.current.startX;
    if (Math.abs(delta) > 6) {
      dragStateRef.current.moved = true;
    }
    el.scrollLeft = dragStateRef.current.startScrollLeft - delta;
  };

  const handleMouseUpOrLeave = () => {
    dragStateRef.current.active = false;
    setIsDragging(false);
  };

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    const el = trackRef.current;
    if (!el) return;
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
    if (e.shiftKey && Math.abs(e.deltaY) > 0) {
      e.preventDefault();
      el.scrollLeft += e.deltaY;
    }
  };

  const hasFocus = hoveredId !== null;

  return (
    <div
      className="relative"
      data-testid="bestsellers-carousel"
    >
      {/* Controls Bar */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs font-medium text-[#000000]">
          Exibindo{' '}
          <strong className="font-semibold text-[#000000]">
            {bestSellers.length} peças mais vendidas
          </strong>
          <span className="hidden sm:inline">
            {' '}
            · passe o mouse sobre uma peça para realçar em foco
          </span>
        </p>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => scrollByDirection('prev')}
            aria-label="Peças anteriores no carrossel de mais vendidas"
            className="flex h-9 w-9 items-center justify-center border border-[#0B2553] bg-[#FFFFFF] text-[#000000] transition-colors hover:bg-[#0B2553] hover:text-[#FFFFFF] sm:h-10 sm:w-10"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => scrollByDirection('next')}
            aria-label="Próximas peças no carrossel de mais vendidas"
            className="flex h-9 w-9 items-center justify-center border border-[#0B2553] bg-[#0B2553] text-[#FFFFFF] transition-colors hover:border-[#071A3C] hover:bg-[#071A3C] sm:h-10 sm:w-10"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Carousel Spotlight Stage — cool navy/gray backdrop dimming when any card is hovered */}
      <div
        className={`relative rounded-none transition-colors duration-300 sm:-mx-2 sm:px-2 ${
          hasFocus ? 'bg-[#0B2553]/[0.10]' : 'bg-transparent'
        }`}
      >
        <div
          ref={trackRef}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUpOrLeave}
          onMouseLeave={() => {
            handleMouseUpOrLeave();
            setHoveredId(null);
          }}
          onWheel={handleWheel}
          className={`no-scrollbar flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-smooth py-4 sm:gap-5 sm:px-2 sm:py-6 ${
            isDragging ? 'cursor-grabbing select-none' : 'cursor-grab'
          }`}
        >
          {bestSellers.map((product, idx) => (
            <BestSellerCard
              key={product.id}
              product={product}
              rank={idx + 1}
              isHovered={hoveredId === product.id}
              isDimmed={hasFocus && hoveredId !== product.id}
              onHoverStart={() => setHoveredId(product.id)}
              onHoverEnd={() =>
                setHoveredId((current) =>
                  current === product.id ? null : current
                )
              }
              onQuickView={onQuickView}
            />
          ))}
        </div>
      </div>

      {/* Slide Indicator Dots */}
      {bestSellers.length > 1 && (
        <div
          className="mt-4 flex items-center justify-center gap-2"
          role="tablist"
          aria-label="Indicadores do carrossel de mais vendidas"
        >
          {bestSellers.map((product, idx) => {
            const isActive = idx === activeSlide;
            return (
              <button
                key={`bs-dot-${product.id}`}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`Ir para peça mais vendida ${idx + 1}: ${product.name}`}
                onClick={() => scrollToIndex(idx)}
                className={`h-2 transition-all duration-300 ${
                  isActive
                    ? 'w-7 bg-[#0B2553]'
                    : 'w-2 bg-[#BFBFBF] hover:bg-[#0B2553]'
                }`}
              />
            );
          })}
        </div>
      )}
    </div>
  );
}
