import { MessageCircle, Ruler, X } from 'lucide-react';
import { useEffect } from 'react';
import { siteInfo } from '../data/data';
import type { Product } from '../types/catalog';
import {
  ALL_CATALOG_SIZES,
  buildWhatsappGeneralUrl,
  buildWhatsappProductUrl,
  getCatalogSizeMatrix,
} from '../utils/catalog';

interface SizeGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
  product?: Product | null;
}

export default function SizeGuideModal({
  isOpen,
  onClose,
  product,
}: SizeGuideModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const matrix = getCatalogSizeMatrix();
  const whatsappUrl = product
    ? buildWhatsappProductUrl(product)
    : buildWhatsappGeneralUrl(
        'Olá, equipe Wolf Strong! Gostaria de confirmar as medidas oficiais em centímetros antes de realizar minha compra.'
      );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B2553]/60 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="size-guide-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto border border-[#BFBFBF] bg-[#FFFFFF] p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#BFBFBF] pb-5">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#000000]">
              Grade Oficial de Tamanhos
            </p>
            <h2
              id="size-guide-title"
              className="mt-1 font-display text-3xl font-extrabold uppercase tracking-tight text-[#000000]"
            >
              Guia de Tamanhos Wolf Strong
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-10 w-10 items-center justify-center border border-[#BFBFBF] text-[#000000] transition-colors hover:border-[#0B2553] hover:bg-[#F2F4F7]"
            aria-label="Fechar guia de tamanhos"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Honest notice: no invented cm measurements */}
        <div className="mt-5 border border-[#0B2553]/25 bg-[#F2F4F7] p-4">
          <div className="flex items-start gap-3">
            <Ruler className="mt-0.5 h-5 w-5 shrink-0 text-[#000000]" />
            <div className="text-sm leading-relaxed text-[#000000]">
              <p className="font-semibold">
                Confirmação de medidas em centímetros (cm) via atendimento oficial
              </p>
              <p className="mt-1 text-[#000000]">
                A Wolf Strong trabalha com grades do{' '}
                <strong className="font-semibold text-[#000000]">P ao XG</strong> e{' '}
                <strong className="font-semibold text-[#000000]">Tamanho Único</strong> em
                acessórios. Como a elasticidade e a compressão variam por modelo e tecido,
                confirme as medidas exatas em cm pelo WhatsApp{' '}
                <strong className="font-semibold text-[#000000]">
                  {siteInfo.whatsappDisplay}
                </strong>{' '}
                antes da compra.
              </p>
            </div>
          </div>
        </div>

        {product && (
          <div className="mt-6 border border-[#BFBFBF] bg-[#FFFFFF] p-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#000000]">
              Grade desta peça
            </p>
            <div className="mt-1 flex flex-wrap items-center justify-between gap-2">
              <p className="text-sm font-semibold text-[#000000]">{product.name}</p>
              <span className="text-xs text-[#000000]">{product.categoryLabel}</span>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {product.availableSizes.map((size) => {
                const hasAnyStockInSize = product.variants.some(
                  (v) => v.size === size && v.available
                );
                return (
                  <span
                    key={size}
                    className={`inline-flex items-center gap-1.5 border px-3 py-1.5 text-xs font-semibold uppercase tracking-wider ${
                      hasAnyStockInSize
                        ? 'border-[#0B2553] bg-[#0B2553] text-white'
                        : 'border-[#BFBFBF] bg-[#F2F4F7] text-[#000000] line-through'
                    }`}
                  >
                    {size}
                    <span className="text-[10px] font-normal normal-case opacity-85">
                      {hasAnyStockInSize ? 'disponível' : 'esgotado'}
                    </span>
                  </span>
                );
              })}
            </div>
          </div>
        )}

        {/* Real catalog size matrix by category */}
        <div className="mt-6">
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#000000]">
            Grades disponíveis no catálogo por categoria
          </p>
          <div className="overflow-x-auto border border-[#BFBFBF]">
            <table className="w-full border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-[#BFBFBF] bg-[#F2F4F7]">
                  <th className="px-4 py-3 font-semibold uppercase tracking-wider text-[#000000]">
                    Categoria
                  </th>
                  {ALL_CATALOG_SIZES.map((size) => (
                    <th
                      key={size}
                      className="px-2.5 py-3 text-center font-semibold uppercase tracking-wider text-[#000000]"
                    >
                      {size}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {matrix.map((row) => (
                  <tr
                    key={row.categorySlug}
                    className="border-b border-[#BFBFBF]/70 last:border-b-0"
                  >
                    <td className="px-4 py-3 font-medium text-[#000000]">
                      {row.categoryLabel}
                    </td>
                    {ALL_CATALOG_SIZES.map((size) => {
                      const supported = row.sizes.includes(size);
                      return (
                        <td key={size} className="px-2.5 py-3 text-center">
                          {supported ? (
                            <span className="inline-block h-2.5 w-2.5 bg-[#0B2553]" title={`Grade ${size} presente em ${row.categoryLabel}`} />
                          ) : (
                            <span className="text-[#000000]/35">—</span>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Exchange info from siteInfo */}
        <div className="mt-5 flex flex-col gap-3 border-t border-[#BFBFBF] pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-[#000000]">
            Troca ou devolução garantida em até <strong className="text-[#000000]">7 dias</strong> após a compra.
          </p>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-[#0B2553] px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#071A3C]"
          >
            <MessageCircle className="h-4 w-4" />
            Confirmar medidas no WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}
