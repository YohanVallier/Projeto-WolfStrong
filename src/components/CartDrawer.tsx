import {
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  Truck,
  X,
} from 'lucide-react';
import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { buildWhatsappGeneralUrl } from '../utils/catalog';

const FREE_SHIPPING_THRESHOLD = 30;

function formatBRL(value: number): string {
  return value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });
}

export default function CartDrawer() {
  const {
    items,
    isOpen,
    closeCart,
    removeItem,
    updateQuantity,
    clearCart,
    totalItems,
    subtotal,
    pixTotal,
  } = useCart();

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeCart();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, closeCart]);

  if (!isOpen) return null;

  const freeShippingUnlocked = subtotal >= FREE_SHIPPING_THRESHOLD;
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const freeShippingProgress = Math.min(
    100,
    Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100)
  );

  const whatsappSummaryLines = [
    'Olá, equipe Wolf Strong! Gostaria de finalizar meu pedido:',
    '',
    ...items.map(
      (item, index) =>
        `${index + 1}. ${item.product.name} (${item.color} · Tam. ${item.size}) — Qtd: ${item.quantity} × ${item.product.priceFormatted}`
    ),
    '',
    `Subtotal: ${formatBRL(subtotal)}`,
    `Total no Pix (5% OFF): ${formatBRL(pixTotal)}`,
  ].join('\n');

  const whatsappCheckoutHref = buildWhatsappGeneralUrl(whatsappSummaryLines);

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Carrinho de compras"
      data-testid="cart-drawer"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#0B2553]/40 backdrop-blur-[1px]"
        onClick={closeCart}
        aria-hidden="true"
      />

      {/* Drawer Panel */}
      <aside className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-[#BFBFBF] bg-[#FFFFFF] text-[#000000] shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#BFBFBF] bg-[#FFFFFF] px-5 py-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-[#000000]" />
            <h2 className="font-display text-2xl font-extrabold uppercase leading-none tracking-tight text-[#000000]">
              Seu Carrinho
            </h2>
            <span className="bg-[#0B2553] px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#FFFFFF]">
              {totalItems} {totalItems === 1 ? 'peça' : 'peças'}
            </span>
          </div>

          <button
            type="button"
            onClick={closeCart}
            aria-label="Fechar carrinho"
            className="flex h-9 w-9 items-center justify-center border border-[#BFBFBF] bg-[#FFFFFF] text-[#000000] transition-colors hover:border-[#0B2553] hover:bg-[#F2F4F7]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Free Shipping Bar */}
        <div className="border-b border-[#BFBFBF] bg-[#F2F4F7] px-5 py-3">
          <div className="flex items-center gap-2 text-xs text-[#000000]">
            <Truck className="h-4 w-4 shrink-0 text-[#000000]" />
            {freeShippingUnlocked ? (
              <p className="font-semibold text-[#000000]">
                Frete grátis elegível desbloqueado! (Acima de R$ 30,00)
              </p>
            ) : (
              <p className="text-[#000000]">
                Faltam{' '}
                <strong className="font-bold">
                  {formatBRL(remainingForFreeShipping)}
                </strong>{' '}
                para frete grátis (acima de R$ 30,00)
              </p>
            )}
          </div>
          <div className="mt-2 h-1.5 w-full overflow-hidden bg-[#BFBFBF]/60">
            <div
              className="h-full bg-[#0B2553] transition-all duration-300"
              style={{ width: `${freeShippingProgress}%` }}
            />
          </div>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto px-5 py-4">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <div className="flex h-14 w-14 items-center justify-center border border-[#BFBFBF] bg-[#F2F4F7]">
                <ShoppingBag className="h-6 w-6 text-[#000000]" />
              </div>
              <p className="mt-4 font-display text-2xl font-extrabold uppercase text-[#000000]">
                Seu carrinho está vazio
              </p>
              <p className="mt-1.5 max-w-xs text-xs leading-relaxed text-[#000000]">
                Adicione suas peças favoritas da Wolf Strong para montar seu pedido com 5% OFF no Pix.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-2.5">
                <Link
                  to="/colecao/ofertas"
                  onClick={closeCart}
                  className="bg-[#0B2553] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#FFFFFF] transition-colors hover:bg-[#071A3C]"
                >
                  Ver Ofertas
                </Link>
                <Link
                  to="/colecao/todos"
                  onClick={closeCart}
                  className="border border-[#BFBFBF] bg-[#FFFFFF] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#000000] transition-colors hover:border-[#0B2553]"
                >
                  Explorar Coleção
                </Link>
              </div>
            </div>
          ) : (
            <ul className="divide-y divide-[#BFBFBF]/70">
              {items.map((item) => {
                const thumb = item.product.defaultImage || item.product.images[0];
                const isOffer = item.product.isOnSale;

                return (
                  <li key={item.key} className="flex gap-3.5 py-4 first:pt-0">
                    <Link
                      to={`/produto/${item.product.slug}`}
                      onClick={closeCart}
                      className="relative h-24 w-20 shrink-0 overflow-hidden border border-[#BFBFBF] bg-[#F2F4F7]"
                    >
                      {thumb && (
                        <img
                          src={thumb}
                          alt={item.product.name}
                          className="h-full w-full object-cover object-top"
                        />
                      )}
                      {isOffer && item.product.discountPercent > 0 && (
                        <span className="absolute left-1 top-1 bg-[#DC2626] px-1 py-0.5 text-[9px] font-bold uppercase leading-none text-[#FFFFFF]">
                          -{item.product.discountPercent}%
                        </span>
                      )}
                    </Link>

                    <div className="flex min-w-0 flex-1 flex-col justify-between">
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <Link
                            to={`/produto/${item.product.slug}`}
                            onClick={closeCart}
                            className="line-clamp-2 text-xs font-bold leading-snug text-[#000000] hover:underline"
                          >
                            {item.product.name}
                          </Link>
                          <button
                            type="button"
                            onClick={() => removeItem(item.key)}
                            aria-label={`Remover ${item.product.name} do carrinho`}
                            className="shrink-0 p-1 text-[#000000] transition-opacity hover:opacity-65"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>

                        <p className="mt-1 text-[11px] text-[#000000]">
                          Cor: <span className="font-semibold">{item.color}</span> · Tam.:{' '}
                          <span className="font-semibold">{item.size}</span>
                        </p>
                      </div>

                      <div className="mt-2.5 flex items-center justify-between gap-2">
                        {/* Quantity controls */}
                        <div className="inline-flex items-center border border-[#BFBFBF] bg-[#FFFFFF]">
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(item.key, item.quantity - 1)
                            }
                            aria-label={`Diminuir quantidade de ${item.product.name}`}
                            className="flex h-7 w-7 items-center justify-center text-[#000000] transition-colors hover:bg-[#F2F4F7]"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span
                            className="min-w-[28px] text-center text-xs font-bold text-[#000000]"
                            data-testid="cart-item-qty"
                          >
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(item.key, item.quantity + 1)
                            }
                            aria-label={`Aumentar quantidade de ${item.product.name}`}
                            className="flex h-7 w-7 items-center justify-center text-[#000000] transition-colors hover:bg-[#F2F4F7]"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>

                        {/* Unit / Line Price */}
                        <div className="text-right">
                          {isOffer && item.product.compareAtPriceFormatted && (
                            <span className="mr-1.5 text-[11px] text-[#000000] line-through opacity-65">
                              {item.product.compareAtPriceFormatted}
                            </span>
                          )}
                          <span
                            className={`text-sm font-bold ${
                              isOffer ? 'text-[#DC2626]' : 'text-[#000000]'
                            }`}
                            data-testid={
                              isOffer ? 'cart-item-offer-price' : 'cart-item-price'
                            }
                          >
                            {item.product.priceFormatted}
                          </span>
                        </div>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {/* Footer Totals & Actions */}
        {items.length > 0 && (
          <div className="space-y-3 border-t border-[#BFBFBF] bg-[#F2F4F7] px-5 py-4">
            <div className="space-y-1.5 text-sm text-[#000000]">
              <div className="flex items-center justify-between">
                <span>Subtotal</span>
                <span className="font-bold text-[#000000]">
                  {formatBRL(subtotal)}
                </span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-[#000000]">
                  Total no Pix (5% OFF)
                </span>
                <span className="text-sm font-extrabold text-[#DC2626]">
                  {formatBRL(pixTotal)}
                </span>
              </div>
            </div>

            <a
              href={whatsappCheckoutHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 bg-[#0B2553] px-4 py-3 text-xs font-bold uppercase tracking-[0.14em] text-[#FFFFFF] transition-colors hover:bg-[#071A3C]"
            >
              <MessageCircle className="h-4 w-4" />
              Finalizar Pedido no WhatsApp
            </a>

            <button
              type="button"
              onClick={clearCart}
              className="inline-flex w-full items-center justify-center gap-1.5 border border-[#BFBFBF] bg-[#FFFFFF] px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#000000] transition-colors hover:border-[#0B2553]"
            >
              <Trash2 className="h-3 w-3" />
              Limpar carrinho
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
