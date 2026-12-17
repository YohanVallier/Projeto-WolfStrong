import { Eye, ShoppingBag } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import type { Product } from '../types/catalog';
import {
  getColorHex,
  getColorImage,
  getDefaultSelectedSize,
  getGenderLabel,
  isLightColor,
} from '../utils/catalog';

interface ProductCardProps {
  product: Product;
  onQuickView: (product: Product) => void;
}

export default function ProductCard({ product, onQuickView }: ProductCardProps) {
  const { addItem } = useCart();
  const [activeColor, setActiveColor] = useState<string>(
    product.availableColors[0] ?? 'Padrão da foto'
  );

  const displayedImage = getColorImage(product, activeColor);

  const handleAddToCart = () => {
    const size = getDefaultSelectedSize(product, activeColor);
    addItem(product, {
      color: activeColor,
      size,
      quantity: 1,
      openDrawer: true,
    });
  };

  return (
    <article className="group flex flex-col border border-[#BFBFBF] bg-[#FFFFFF] transition-colors duration-200 hover:border-[#0B2553]">
      {/* Media frame */}
      <div className="relative aspect-[4/5] overflow-hidden bg-[#F2F4F7]">
        <Link
          to={`/produto/${product.slug}`}
          className="block h-full w-full"
          aria-label={`Ver detalhes de ${product.name}`}
        >
          <img
            src={displayedImage}
            alt={`${product.name} - ${activeColor}`}
            loading="lazy"
            className={`h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03] ${
              !product.hasStock ? 'opacity-65 grayscale-[35%]' : ''
            }`}
          />
        </Link>

        {/* Badges */}
        <div className="pointer-events-none absolute left-2 top-2 flex flex-col items-start gap-1 sm:left-3 sm:top-3 sm:gap-1.5">
          {!product.hasStock ? (
            <span className="bg-[#4A5568] px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-[0.1em] text-white sm:px-2.5 sm:py-1 sm:text-[10px] sm:tracking-[0.14em]">
              Indisponível
            </span>
          ) : (
            product.isOnSale &&
            product.discountPercent > 0 && (
              <span className="bg-[#DC2626] px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-[0.1em] text-white sm:px-2.5 sm:py-1 sm:text-[10px] sm:tracking-[0.14em]">
                -{product.discountPercent}% OFF
              </span>
            )
          )}
        </div>

        {/* Quick View trigger */}
        <button
          type="button"
          onClick={() => onQuickView(product)}
          className="absolute bottom-2 right-2 inline-flex h-7 w-7 items-center justify-center border border-[#BFBFBF] bg-[#FFFFFF]/95 text-[#000000] backdrop-blur-sm transition-all hover:border-[#0B2553] hover:bg-[#0B2553] hover:text-white sm:bottom-3 sm:right-3 sm:h-auto sm:w-auto sm:gap-1.5 sm:px-3 sm:py-1.5 sm:text-[11px] sm:font-semibold sm:uppercase sm:tracking-[0.12em]"
          aria-label={`Espiar ${product.name}`}
        >
          <Eye className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">Espiar</span>
        </button>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col justify-between p-2.5 sm:p-4">
        <div>
          <div className="flex items-center justify-between gap-1.5 text-[9px] font-semibold uppercase tracking-[0.12em] text-[#000000] sm:gap-2 sm:text-[10px] sm:tracking-[0.16em]">
            <span className="truncate">{product.categoryLabel}</span>
            <span className="hidden shrink-0 text-[#000000] sm:inline">
              {getGenderLabel(product.gender)}
            </span>
          </div>

          <h3 className="mt-1 line-clamp-2 min-h-[2rem] font-sans text-xs font-semibold leading-snug text-[#000000] sm:mt-1.5 sm:min-h-0 sm:text-sm">
            <Link
              to={`/produto/${product.slug}`}
              className="transition-colors hover:underline"
            >
              {product.name}
            </Link>
          </h3>

          {/* Interactive color swatches */}
          <div className="mt-2 flex flex-wrap items-center gap-1 sm:mt-3 sm:gap-1.5">
            {product.availableColors.map((color) => {
              const isSelected = color === activeColor;
              return (
                <button
                  key={color}
                  type="button"
                  onMouseEnter={() => setActiveColor(color)}
                  onClick={() => setActiveColor(color)}
                  title={color}
                  aria-label={`Selecionar cor ${color} para ${product.name}`}
                  className={`flex h-4 w-4 items-center justify-center rounded-full transition-transform sm:h-5 sm:w-5 ${
                    isSelected
                      ? 'ring-1 ring-[#0B2553] ring-offset-1 ring-offset-white sm:ring-offset-2'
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
            <span className="ml-0.5 hidden truncate text-[11px] text-[#000000] sm:ml-1 sm:inline">
              {activeColor}
            </span>
          </div>
        </div>

        {/* Price & CTA */}
        <div className="mt-2.5 border-t border-[#BFBFBF]/70 pt-2 sm:mt-4 sm:pt-3">
          {product.hasStock ? (
            <>
              <div className="flex flex-wrap items-baseline gap-x-1.5 gap-y-0.5 sm:gap-2">
                {product.compareAtPriceFormatted && (
                  <span className="text-[10px] text-[#000000] opacity-65 line-through sm:text-xs">
                    {product.compareAtPriceFormatted}
                  </span>
                )}
                <span
                  className={`text-sm font-bold sm:text-base ${
                    product.isOnSale ? 'text-[#DC2626]' : 'text-[#000000]'
                  }`}
                >
                  {product.priceFormatted}
                </span>
              </div>
              <p
                className={`mt-0.5 text-[10px] font-semibold sm:text-xs ${
                  product.isOnSale ? 'text-[#DC2626]' : 'text-[#000000]'
                }`}
              >
                {product.pixPriceFormatted}{' '}
                <span className="font-normal text-[#000000]">no Pix</span>
              </p>
              {product.installmentsText ? (
                <p className="mt-0.5 truncate text-[10px] text-[#000000] sm:text-[11px]">
                  {product.installmentsText}
                </p>
              ) : (
                <p className="mt-0.5 truncate text-[10px] text-[#000000] sm:text-[11px]">
                  Tam.: {product.availableSizes.join(' · ')}
                </p>
              )}
            </>
          ) : (
            <div className="space-y-0.5 sm:space-y-1">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-[#000000] sm:text-xs">
                Indisponível
              </p>
              <p className="truncate text-[10px] text-[#000000] sm:text-[11px]">
                Último valor: {product.priceFormatted}
              </p>
            </div>
          )}

          <div className="mt-2.5 flex items-center gap-2 sm:mt-3">
            {product.hasStock && (
              <button
                type="button"
                onClick={handleAddToCart}
                aria-label={`Adicionar ${product.name} ao carrinho`}
                className="inline-flex w-full flex-1 items-center justify-center gap-1.5 bg-[#0B2553] px-2.5 py-2 text-[10px] font-semibold uppercase tracking-[0.1em] text-white transition-colors hover:bg-[#071A3C] sm:px-3 sm:text-[11px] sm:tracking-[0.12em]"
              >
                <ShoppingBag className="h-3.5 w-3.5 shrink-0" />
                Adicionar
              </button>
            )}
            <Link
              to={`/produto/${product.slug}`}
              className={`${
                product.hasStock ? 'hidden sm:block sm:px-3' : 'flex-1'
              } border border-[#0B2553] bg-[#FFFFFF] py-2 text-center text-[10px] font-semibold uppercase tracking-[0.1em] text-[#000000] transition-colors hover:bg-[#0B2553] hover:text-white sm:text-[11px] sm:tracking-[0.12em]`}
            >
              Ver Peça
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
