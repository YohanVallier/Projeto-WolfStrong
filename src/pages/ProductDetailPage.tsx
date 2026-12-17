import {
  ArrowLeft,
  CheckCircle2,
  ChevronRight,
  MessageCircle,
  Ruler,
  ShieldCheck,
  ShoppingBag,
  Truck,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { useCart } from '../context/CartContext';
import { catalog } from '../data/data';
import type { Product } from '../types/catalog';
import {
  buildWhatsappProductUrl,
  getColorHex,
  getColorImage,
  getDefaultSelectedColor,
  getDefaultSelectedSize,
  getGenderLabel,
  getRelatedProducts,
  isColorAvailable,
  isLightColor,
  isSizeAvailableForColor,
} from '../utils/catalog';

interface ProductDetailPageProps {
  onOpenSizeGuide: (product: Product) => void;
  onQuickView: (product: Product) => void;
}

export default function ProductDetailPage({
  onOpenSizeGuide,
  onQuickView,
}: ProductDetailPageProps) {
  const { addItem } = useCart();
  const { slug } = useParams<{ slug: string }>();

  const product = useMemo(
    () => catalog.find((item) => item.slug === slug),
    [slug]
  );

  const [selectedColor, setSelectedColor] = useState('');
  const [selectedSize, setSelectedSize] = useState('');
  const [activeImage, setActiveImage] = useState('');

  useEffect(() => {
    if (!product) return;
    const defaultColor = getDefaultSelectedColor(product);
    const defaultSize = getDefaultSelectedSize(product, defaultColor);
    setSelectedColor(defaultColor);
    setSelectedSize(defaultSize);
    setActiveImage(getColorImage(product, defaultColor));
  }, [product]);

  const currentColor = product
    ? selectedColor || getDefaultSelectedColor(product)
    : '';
  const currentSize = product
    ? selectedSize || getDefaultSelectedSize(product, currentColor)
    : '';
  const colorImage = product ? getColorImage(product, currentColor) : '';
  const displayedImage = activeImage || colorImage;

  const galleryImages = useMemo(() => {
    if (!product) return [];
    const merged = [colorImage, ...product.images].filter(Boolean);
    return Array.from(new Set(merged));
  }, [colorImage, product]);

  const relatedProducts = useMemo(
    () => (product ? getRelatedProducts(product, 4) : []),
    [product]
  );

  if (!product) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-20 text-center sm:px-6">
        <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#000000]">
          Catálogo Wolf Strong
        </p>
        <h1 className="mt-2 font-display text-5xl font-extrabold uppercase text-[#000000]">
          Peça não encontrada
        </h1>
        <p className="mt-3 text-sm text-[#000000]">
          O modelo procurado não está listado nesta vitrine. Explore o catálogo
          completo para ver as 28 peças disponíveis.
        </p>
        <Link
          to="/colecao/todos"
          className="mt-6 inline-flex items-center gap-2 bg-[#0B2553] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.15em] text-white hover:bg-[#071A3C]"
        >
          <ArrowLeft className="h-4 w-4" />
          Voltar ao Catálogo
        </Link>
      </div>
    );
  }

  const handleColorChange = (color: string) => {
    setSelectedColor(color);
    setActiveImage(getColorImage(product, color));
    if (!isSizeAvailableForColor(product, currentSize, color)) {
      setSelectedSize(getDefaultSelectedSize(product, color));
    }
  };

  const whatsappUrl = buildWhatsappProductUrl(product, currentColor, currentSize);
  const selectedComboAvailable = isSizeAvailableForColor(
    product,
    currentSize,
    currentColor
  );

  const handleAddToCart = () => {
    addItem(product, {
      color: currentColor,
      size: currentSize,
      quantity: 1,
      openDrawer: true,
    });
  };

  return (
    <div className="bg-[#F2F4F7]">
      {/* Breadcrumb Bar */}
      <div className="border-b border-[#BFBFBF] bg-[#FFFFFF]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-2 px-4 py-3.5 text-xs text-[#000000] sm:px-6 lg:px-8">
          <Link to="/" className="hover:underline">
            Início
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <Link
            to={`/colecao/${product.categorySlug}`}
            className="hover:underline"
          >
            {product.categoryLabel}
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="font-semibold text-[#000000]">{product.name}</span>
        </div>
      </div>

      {/* Product Detail Grid */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Gallery Column */}
          <div className="lg:col-span-7">
            <div className="relative overflow-hidden border border-[#BFBFBF] bg-[#FFFFFF]">
              <div className="aspect-[4/5] w-full overflow-hidden bg-[#F2F4F7]">
                <img
                  src={displayedImage}
                  alt={`${product.name} — Cor ${currentColor}`}
                  className={`h-full w-full object-cover object-top ${
                    !product.hasStock ? 'opacity-65 grayscale-[30%]' : ''
                  }`}
                />
              </div>

              <div className="absolute left-4 top-4 flex flex-wrap gap-2">
                {!product.hasStock ? (
                  <span className="bg-[#4A5568] px-3 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-white">
                    Indisponível
                  </span>
                ) : (
                  product.isOnSale &&
                  product.discountPercent > 0 && (
                    <span className="bg-[#DC2626] px-3 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-white">
                      -{product.discountPercent}% OFF
                    </span>
                  )
                )}
              </div>
            </div>

            {/* Thumbnail Strip */}
            {galleryImages.length > 1 && (
              <div className="mt-3 grid grid-cols-5 gap-2.5 sm:grid-cols-6">
                {galleryImages.map((imgPath, idx) => {
                  const active = imgPath === displayedImage;
                  return (
                    <button
                      key={`${imgPath}-${idx}`}
                      type="button"
                      onClick={() => setActiveImage(imgPath)}
                      aria-label={`Ver imagem ${idx + 1} de ${product.name}`}
                      className={`aspect-square overflow-hidden border bg-[#FFFFFF] transition-all ${
                        active
                          ? 'border-[#0B2553] ring-1 ring-[#0B2553]'
                          : 'border-[#BFBFBF] opacity-80 hover:border-[#1E3F73] hover:opacity-100'
                      }`}
                    >
                      <img
                        src={imgPath}
                        alt={`${product.name} foto ${idx + 1}`}
                        loading="lazy"
                        className="h-full w-full object-cover object-top"
                      />
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Specifications & Actions Column */}
          <div className="lg:col-span-5">
            <div className="border border-[#BFBFBF] bg-[#FFFFFF] p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-[#000000]">
                <Link
                  to={`/colecao/${product.categorySlug}`}
                  className="hover:underline"
                >
                  {product.categoryLabel}
                </Link>
                <span>·</span>
                <span>{getGenderLabel(product.gender)}</span>
              </div>

              <h1 className="mt-2 font-display text-4xl font-extrabold uppercase leading-[0.95] tracking-tight text-[#000000] sm:text-5xl">
                {product.name}
              </h1>

              {/* Stock Status Notice if out of stock */}
              {!product.hasStock && (
                <div className="mt-4 border border-[#0B2553] bg-[#F2F4F7] p-4">
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#000000]">
                    Indisponível na loja
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#000000]">
                    Esta peça está sem grade ativa no estoque oficial no momento.
                    Consulte previsão de reposição pelo WhatsApp.
                  </p>
                </div>
              )}

              {/* Pricing Block */}
              <div className="mt-5 border-y border-[#BFBFBF]/70 py-5">
                <div className="flex flex-wrap items-baseline gap-3">
                  {product.compareAtPriceFormatted && (
                    <span className="text-base text-[#000000] opacity-65 line-through">
                      {product.compareAtPriceFormatted}
                    </span>
                  )}
                  <span
                    className={`text-3xl font-bold tracking-tight ${
                      product.isOnSale ? 'text-[#DC2626]' : 'text-[#000000]'
                    }`}
                  >
                    {product.priceFormatted}
                  </span>
                  {product.isOnSale && product.discountPercent > 0 && (
                    <span className="bg-[#DC2626] px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider text-white">
                      Economize {product.discountPercent}%
                    </span>
                  )}
                </div>

                <div className="mt-3 flex items-center justify-between border border-[#0B2553]/25 bg-[#F2F4F7] px-3.5 py-2.5">
                  <span
                    className={`text-sm font-bold ${
                      product.isOnSale ? 'text-[#DC2626]' : 'text-[#000000]'
                    }`}
                  >
                    {product.pixPriceFormatted} no Pix
                  </span>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#000000]">
                    5% OFF aplicado
                  </span>
                </div>

                {product.installmentsText && (
                  <p className="mt-2.5 text-xs font-medium text-[#000000]">
                    Cartão de crédito: <strong className="text-[#000000]">{product.installmentsText}</strong>
                  </p>
                )}
              </div>

              {/* Color Swatches */}
              <div className="mt-6">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold uppercase tracking-[0.14em] text-[#000000]">
                    Cor selecionada:{' '}
                    <span className="font-medium normal-case text-[#000000]">
                      {currentColor}
                    </span>
                  </span>
                  {!isColorAvailable(product, currentColor) && (
                    <span className="font-semibold text-[#000000]">
                      Indisponível nesta cor
                    </span>
                  )}
                </div>

                <div className="mt-3 flex flex-wrap gap-2">
                  {product.availableColors.map((color) => {
                    const selected = color === currentColor;
                    const colorAvail = isColorAvailable(product, color);
                    return (
                      <button
                        key={color}
                        type="button"
                        onClick={() => handleColorChange(color)}
                        className={`inline-flex items-center gap-2 border px-3 py-2 text-xs transition-all ${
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
              <div className="mt-6">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#000000]">
                    Grade de Tamanhos
                  </span>
                  <button
                    type="button"
                    onClick={() => onOpenSizeGuide(product)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#000000] underline underline-offset-4 hover:opacity-75"
                  >
                    <Ruler className="h-3.5 w-3.5" />
                    Guia de tamanhos e medidas
                  </button>
                </div>

                <div className="mt-3 flex flex-wrap gap-2">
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
                        title={
                          available
                            ? `${size} disponível em ${currentColor}`
                            : `${size} esgotado em ${currentColor}`
                        }
                        className={`min-w-[52px] border px-3.5 py-2.5 text-xs font-bold uppercase tracking-wider transition-colors ${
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

                <p className="mt-2.5 text-xs text-[#000000]">
                  {product.hasStock ? (
                    selectedComboAvailable ? (
                      <span className="inline-flex items-center gap-1.5 font-medium text-[#000000]">
                        <CheckCircle2 className="h-3.5 w-3.5 text-[#000000]" />
                        Combinação disponível: {currentColor} · Tamanho {currentSize}
                      </span>
                    ) : (
                      <span className="font-medium text-[#000000]">
                        Esta cor não possui o tamanho selecionado disponível no momento.
                      </span>
                    )
                  ) : (
                    <span>Nenhuma variação disponível no momento.</span>
                  )}
                </p>
              </div>

              {/* Action Buttons */}
              <div className="mt-7 space-y-3 border-t border-[#BFBFBF]/70 pt-6">
                {product.hasStock ? (
                  <button
                    type="button"
                    disabled={!selectedComboAvailable}
                    onClick={handleAddToCart}
                    className="flex w-full items-center justify-center gap-2 bg-[#0B2553] px-6 py-4 text-xs font-bold uppercase tracking-[0.16em] text-white transition-colors hover:bg-[#071A3C] disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <ShoppingBag className="h-4 w-4" />
                    Adicionar ao Carrinho
                  </button>
                ) : (
                  <div className="border border-[#BFBFBF] bg-[#F2F4F7] px-6 py-4 text-center text-xs font-bold uppercase tracking-[0.16em] text-[#000000]">
                    Peça temporariamente indisponível
                  </div>
                )}

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 border border-[#0B2553] bg-[#FFFFFF] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.15em] text-[#000000] transition-colors hover:bg-[#0B2553] hover:text-white"
                >
                  <MessageCircle className="h-4 w-4" />
                  Tirar dúvida no WhatsApp
                </a>
              </div>

              {/* Official Terms Mini-List */}
              <div className="mt-6 space-y-2.5 border-t border-[#BFBFBF]/70 pt-5 text-xs text-[#000000]">
                <div className="flex items-center gap-2.5">
                  <Truck className="h-4 w-4 shrink-0 text-[#000000]" />
                  <span>
                    Frete grátis acima de <strong className="text-[#000000]">R$30,00</strong> no carrinho.
                  </span>
                </div>
                <div className="flex items-center gap-2.5">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-[#000000]" />
                  <span>
                    Troca ou devolução em até <strong className="text-[#000000]">7 dias</strong> após a compra.
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-16 border-t border-[#BFBFBF] pt-12">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#000000]">
                  Continue Explorando
                </p>
                <h2 className="mt-1 font-display text-4xl font-extrabold uppercase tracking-tight text-[#000000]">
                  Peças Relacionadas
                </h2>
              </div>
              <Link
                to={`/colecao/${product.categorySlug}`}
                className="text-xs font-semibold uppercase tracking-[0.15em] text-[#000000] underline underline-offset-4 hover:opacity-75"
              >
                Ver toda a categoria {product.categoryLabel}
              </Link>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
              {relatedProducts.map((rel) => (
                <ProductCard
                  key={rel.id}
                  product={rel}
                  onQuickView={onQuickView}
                />
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
