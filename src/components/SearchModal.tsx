import { ArrowRight, Search, X } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { catalog } from '../data/data';
import { filterAndSortProducts, getGenderLabel } from '../utils/catalog';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const SUGGESTED_TERMS = ['Top', 'Conjunto', 'Legging', 'Dry Fit', 'Preto', 'Expresso', 'Masculino'];

export default function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setQuery('');
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const results = useMemo(() => {
    if (!query.trim()) {
      return catalog.filter((p) => p.isFeatured && p.hasStock).slice(0, 6);
    }
    return filterAndSortProducts(catalog, { query, sort: 'featured' }).slice(0, 10);
  }, [query]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#0B2553]/60 p-4 pt-12 backdrop-blur-sm sm:pt-20"
      role="dialog"
      aria-modal="true"
      aria-label="Buscar no catálogo Wolf Strong"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl border border-[#BFBFBF] bg-[#FFFFFF] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-[#BFBFBF] px-5 py-4">
          <Search className="h-5 w-5 shrink-0 text-[#000000]" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar por peça, categoria ou cor (ex: Conjunto, Legging, Azul Marinho)..."
            className="w-full bg-transparent text-sm text-[#000000] placeholder:text-[#000000]/60 focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="text-xs font-medium text-[#000000] hover:underline"
            >
              Limpar
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            className="flex h-9 w-9 shrink-0 items-center justify-center border border-[#BFBFBF] text-[#000000] transition-colors hover:bg-[#F2F4F7]"
            aria-label="Fechar busca"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Quick suggestions */}
        <div className="flex flex-wrap items-center gap-2 border-b border-[#BFBFBF] bg-[#F2F4F7] px-5 py-3">
          <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#000000]">
            Sugestões:
          </span>
          {SUGGESTED_TERMS.map((term) => (
            <button
              key={term}
              type="button"
              onClick={() => setQuery(term)}
              className="border border-[#BFBFBF] bg-[#FFFFFF] px-2.5 py-1 text-xs font-medium text-[#000000] transition-colors hover:border-[#0B2553] hover:bg-[#0B2553] hover:text-white"
            >
              {term}
            </button>
          ))}
        </div>

        {/* Results */}
        <div className="max-h-[60vh] overflow-y-auto p-5">
          <div className="mb-3 flex items-center justify-between">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#000000]">
              {query.trim()
                ? `${results.length} resultado(s) encontrado(s)`
                : 'Destaques do catálogo'}
            </p>
            <Link
              to="/colecao/todos"
              onClick={onClose}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#000000] hover:underline"
            >
              Ver todas as 28 peças <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {results.length === 0 ? (
            <div className="border border-[#BFBFBF] bg-[#F2F4F7] p-8 text-center">
              <p className="text-sm font-medium text-[#000000]">
                Nenhuma peça encontrada para &ldquo;{query}&rdquo;.
              </p>
              <p className="mt-1 text-xs text-[#000000]">
                Tente buscar por nome do modelo, categoria (Tops, Leggings) ou cor.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {results.map((product) => (
                <Link
                  key={product.id}
                  to={`/produto/${product.slug}`}
                  onClick={onClose}
                  className="group flex items-center gap-3.5 border border-[#BFBFBF] bg-[#FFFFFF] p-2.5 transition-colors hover:border-[#0B2553]"
                >
                  <div className="relative h-20 w-16 shrink-0 overflow-hidden bg-[#F2F4F7]">
                    <img
                      src={product.defaultImage}
                      alt={product.name}
                      className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-semibold uppercase tracking-wider text-[#000000]">
                        {product.categoryLabel} · {getGenderLabel(product.gender)}
                      </span>
                    </div>
                    <p className="truncate text-sm font-semibold text-[#000000]">
                      {product.name}
                    </p>
                    <p className="truncate text-[11px] text-[#000000]">
                      Cores: {product.availableColors.join(', ')}
                    </p>
                    <div className="mt-1 flex flex-wrap items-center gap-2">
                      {product.hasStock ? (
                        <>
                          <span
                            className={`text-sm font-bold ${
                              product.isOnSale ? 'text-[#DC2626]' : 'text-[#000000]'
                            }`}
                          >
                            {product.priceFormatted}
                          </span>
                          <span
                            className={`text-[11px] font-medium ${
                              product.isOnSale ? 'text-[#DC2626]' : 'text-[#000000]'
                            }`}
                          >
                            {product.pixPriceFormatted} no Pix
                          </span>
                          {product.isOnSale && product.discountPercent > 0 && (
                            <span className="bg-[#DC2626] px-1.5 py-0.5 text-[10px] font-bold text-white">
                              -{product.discountPercent}%
                            </span>
                          )}
                        </>
                      ) : (
                        <span className="bg-[#E9ECEF] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#000000]">
                          Indisponível na loja
                        </span>
                      )}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
