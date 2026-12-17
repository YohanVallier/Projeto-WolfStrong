import { MessageCircle, Ruler, ShoppingBag, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import type { Product } from '../types/catalog';
import {
  buildWhatsappProductUrl,
  getColorHex,
  getColorImage,
  getDefaultSelectedColor,
  getDefaultSelectedSize,
  getGenderLabel,
  isColorAvailable,
  isLightColor,
  isSizeAvailableForColor,
} from '../utils/catalog';

interface QuickViewModalProps {
  product: Product | null;
  onClose: () => void;
  onOpenSizeGuide: (product: Product) => void;
}

export default function QuickViewModal({
  product,
  onClose,
  onOpenSizeGuide,
}: QuickViewModalProps) {
  const { addItem } = useCart();
  const [selectedColor, setSelectedColor] = useState<string>('');
  const [selectedSize, setSelectedSize] = useState<string>('');

  useEffect(() => {
    if (!product) return;
    const defaultColor = getDefaultSelectedColor(product);
    setSelectedColor(defaultColor);
    setSelectedSize(getDefaultSelectedSize(product, defaultColor));
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [product, onClose]);

  if (!product) return null;

  const currentColor = selectedColor || getDefaultSelectedColor(product);
  const currentSize = selectedSize || getDefaultSelectedSize(product, currentColor);
  const currentImage = getColorImage(product, currentColor);
  const whatsappUrl = buildWhatsappProductUrl(product, currentColor, currentSize);

  const handleSelectColor = (color: string) => {
    setSelectedColor(color);
    if (!isSizeAvailableForColor(product, selectedSize, color)) {
      setSelectedSize(getDefaultSelectedSize(product, color));
    }
  };

  const handleAddToCart = () => {
    addItem(product, {
      color: currentColor,
      size: currentSize,
      quantity: 1,
      openDrawer: true,
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B2553]/65 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quickview-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto border border-[#BFBFBF] bg-[#FFFFFF]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center border border-[#BFBFBF] bg-[#FFFFFF]/95 text-[#000000] transition-colors hover:border-[#0B2553]"
          aria-label="Fechar visualização rápida"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12">
          {/* Image */}
          <div className="relative bg-[#F2F4F7] md:col-span-6">
            <div className="aspect-[4/5] w-full overflow-hidden">
              <img
                src={currentImage}
                alt={`${product.name} - ${currentColor}`}
                className={`h-full w-full object-cover object-top ${
                  !product.hasStock ? 'opacity-65 grayscale-[30%]' : ''
                }`}
              />
            </div>
            <div className="absolute left-4 top-4 flex flex-wrap gap-2">
              {!product.hasStock ? (
                <span className="bg-[#4A5568] px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-white">
                  Indisponível
                </span>
              ) : (
                product.isOnSale &&
                product.discountPercent > 0 && (
                  <span className="bg-[#DC2626] px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-white">
                    -{product.discountPercent}% OFF
                  </span>
                )
              )}
            </div>
          </div>

          {/* Info */}
          <div className="flex flex-col justify-between p-6 sm:p-8 md:col-span-6">
            <div>
              <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#000000]">
                <span>{product.categoryLabel}</span>
                <span>·</span>
                <span>{getGenderLabel(product.gender)}</span>
              </div>

              <h2
                id="quickview-title"
                className="mt-2 font-display text-3xl font-extrabold uppercase leading-none tracking-tight text-[#000000] sm:text-4xl"
              >
                {product.name}
              </h2>

              {/* Pricing */}
              <div className="mt-4 border-y border-[#BFBFBF]/70 py-4">
                <div className="flex flex-wrap items-baseline gap-2.5">
                  {product.compareAtPriceFormatted && (
                    <span className="text-sm text-[#000000] opacity-65 line-through">
                      {product.compareAtPriceFormatted}
                    </span>
                  )}
                  <span
                    className={`text-2xl font-bold ${
                      product.isOnSale ? 'text-[#DC2626]' : 'text-[#000000]'
                    }`}
                  >
                    {product.priceFormatted}
                  </span>
                </div>
                <p
                  className={`mt-1 text-sm font-semibold ${
                    product.isOnSale ? 'text-[#DC2626]' : 'text-[#000000]'
                  }`}
                >
                  {product.pixPriceFormatted}{' '}
                  <span className="font-normal text-[#000000]">no Pix (5% OFF)</span>
                </p>
                {product.installmentsText && (
                  <p className="mt-0.5 text-xs text-[#000000]">
                    ou {product.installmentsText}
                  </p>
                )}
              </div>

              {/* Color Swatches */}
              <div className="mt-5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold uppercase tracking-wider text-[#000000]">
                    Cor: <span className="font-normal text-[#000000]">{currentColor}</span>
                  </span>
                  {!isColorAvailable(product, currentColor) && (
                    <span className="text-[11px] font-medium text-[#000000]">
                      Cor esgotada
                    </span>
                  )}
                </div>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {product.availableColors.map((color) => {
                    const selected = color === currentColor;
                    const colorAvail = isColorAvailable(product, color);
                    return (
                      <button
                        key={color}
                        type="button"
                        onClick={() => handleSelectColor(color)}
                        title={colorAvail ? color : `${color} (esgotado)`}
                        className={`flex items-center gap-2 border px-2.5 py-1.5 text-xs transition-all ${
                          selected
                            ? 'border-[#0B2553] bg-[#F2F4F7] font-semibold text-[#000000]'
                            : 'border-[#BFBFBF] bg-[#FFFFFF] text-[#000000] hover:border-[#0B2553]'
                        } ${!colorAvail ? 'opacity-60' : ''}`}
                      >
                        <span
                          className={`h-3.5 w-3.5 rounded-full ${
                            isLightColor(color) ? 'border border-[#BFBFBF]' : ''
                          }`}
                          style={{ backgroundColor: getColorHex(color) }}
                        />
                        <span>{color}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Size Selector */}
              <div className="mt-5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#000000]">
                    Tamanhos ({currentColor})
                  </span>
                  <button
                    type="button"
                    onClick={() => onOpenSizeGuide(product)}
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#000000] underline underline-offset-4 hover:opacity-75"
                  >
                    <Ruler className="h-3.5 w-3.5" />
                    Guia de tamanhos
                  </button>
                </div>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {product.availableSizes.map((size) => {
                    const available = isSizeAvailableForColor(
                      product,
                      size,
                      currentColor
                    );
                    const isSelected = currentSize === size;
                    return (
                      <button
                        key={size}
                        type="button"
                        disabled={!available}
                        onClick={() => setSelectedSize(size)}
                        className={`min-w-[44px] border px-3 py-2 text-xs font-semibold uppercase transition-colors ${
                          !available
                            ? 'cursor-not-allowed border-[#BFBFBF]/70 bg-[#F2F4F7] text-[#000000]/45 line-through'
                            : isSelected
                              ? 'border-[#0B2553] bg-[#0B2553] text-white'
                              : 'border-[#BFBFBF] bg-[#FFFFFF] text-[#000000] hover:border-[#0B2553]'
                        }`}
                      >
                        {size}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* CTAs */}
            <div className="mt-6 space-y-2.5 border-t border-[#BFBFBF]/70 pt-5">
              {product.hasStock ? (
                <button
                  type="button"
                  onClick={handleAddToCart}
                  className="flex w-full items-center justify-center gap-2 bg-[#0B2553] px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-[#071A3C]"
                >
                  <ShoppingBag className="h-4 w-4" />
                  Adicionar ao Carrinho
                </button>
              ) : (
                <div className="border border-[#BFBFBF] bg-[#F2F4F7] px-4 py-3 text-center text-xs font-semibold uppercase tracking-wider text-[#000000]">
                  Peça temporariamente indisponível
                </div>
              )}

              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                <Link
                  to={`/produto/${product.slug}`}
                  onClick={onClose}
                  className="flex items-center justify-center border border-[#0B2553] bg-[#FFFFFF] px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#000000] transition-colors hover:bg-[#0B2553] hover:text-white"
                >
                  Ver detalhes completos
                </Link>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-1.5 border border-[#BFBFBF] bg-[#FFFFFF] px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#000000] transition-colors hover:border-[#0B2553] hover:bg-[#F2F4F7]"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
