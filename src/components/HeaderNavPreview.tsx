import {
  ChevronRight,
  ExternalLink,
  Instagram,
  Mail,
  MessageCircle,
  Ruler,
  ShieldCheck,
  Tag,
} from 'lucide-react';
import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { catalog, categories, siteInfo } from '../data/data';

export type NavPreviewKey =
  | 'colecoes'
  | 'ofertas'
  | 'feminino'
  | 'masculino'
  | 'contato';

interface HeaderNavPreviewProps {
  activeKey: NavPreviewKey;
  onClose: () => void;
  onOpenSizeGuide: () => void;
}

export default function HeaderNavPreview({
  activeKey,
  onClose,
  onOpenSizeGuide,
}: HeaderNavPreviewProps) {
  const stats = useMemo(() => {
    const onSaleAll = catalog.filter((p) => p.isOnSale);
    const femaleAll = catalog.filter((p) => p.gender === 'feminino');
    const maleAll = catalog.filter((p) => p.gender === 'masculino');

    const discounts = onSaleAll
      .map((p) => p.discountPercent)
      .filter((d) => d > 0);
    const minDiscount = discounts.length > 0 ? Math.min(...discounts) : 28;
    const maxDiscount = discounts.length > 0 ? Math.max(...discounts) : 49;

    const categoryCounts = categories.map((cat) => ({
      ...cat,
      totalCount: catalog.filter((p) => p.categorySlug === cat.slug).length,
      saleCount: onSaleAll.filter((p) => p.categorySlug === cat.slug).length,
      femaleCount: femaleAll.filter((p) => p.categorySlug === cat.slug).length,
      maleCount: maleAll.filter((p) => p.categorySlug === cat.slug).length,
    }));

    return {
      totalCount: catalog.length,
      onSaleCount: onSaleAll.length,
      femaleCount: femaleAll.length,
      femaleSaleCount: femaleAll.filter((p) => p.isOnSale).length,
      maleCount: maleAll.length,
      maleSaleCount: maleAll.filter((p) => p.isOnSale).length,
      minDiscount,
      maxDiscount,
      allCategories: categoryCounts,
      saleCategories: categoryCounts.filter((c) => c.saleCount > 0),
      femaleCategories: categoryCounts.filter((c) => c.femaleCount > 0),
      maleCategories: categoryCounts.filter((c) => c.maleCount > 0),
    };
  }, []);

  return (
    <div
      className="absolute left-0 top-full z-50 w-72 border border-[#BFBFBF] bg-[#FFFFFF] text-[#000000] shadow-xl"
      role="menu"
      aria-label={`Lista de conteúdos em ${activeKey}`}
      data-testid="header-nav-preview"
      data-preview-key={activeKey}
    >
      {/* 1. COLEÇÕES */}
      {activeKey === 'colecoes' && (
        <div className="py-2">
          <div className="border-b border-[#BFBFBF]/70 px-4 py-2">
            <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#000000]">
              Coleções Wolf Strong
            </span>
          </div>
          <ul className="py-1">
            <li>
              <Link
                to="/colecao/todos"
                onClick={onClose}
                role="menuitem"
                className="flex items-center justify-between px-4 py-2 text-xs font-bold text-[#000000] transition-colors hover:bg-[#F2F4F7]"
              >
                <span>Catálogo Completo</span>
                <span className="text-[11px] font-semibold text-[#000000]">
                  {stats.totalCount}
                </span>
              </Link>
            </li>
            {stats.allCategories.map((cat) => (
              <li key={cat.slug}>
                <Link
                  to={`/colecao/${cat.slug}`}
                  onClick={onClose}
                  role="menuitem"
                  className="flex items-center justify-between px-4 py-2 text-xs font-medium text-[#000000] transition-colors hover:bg-[#F2F4F7]"
                >
                  <span>{cat.label}</span>
                  <span className="text-[11px] text-[#000000]">
                    {cat.totalCount}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="border-t border-[#BFBFBF]/70 pt-1">
            <Link
              to="/colecao/ofertas"
              onClick={onClose}
              role="menuitem"
              className="flex items-center justify-between px-4 py-2 text-xs font-bold text-[#DC2626] transition-colors hover:bg-[#F2F4F7]"
            >
              <span className="inline-flex items-center gap-1.5">
                <Tag className="h-3.5 w-3.5" />
                Ofertas Reais ({stats.minDiscount}% a {stats.maxDiscount}% OFF)
              </span>
              <span className="bg-[#DC2626] px-1.5 py-0.5 text-[10px] font-bold text-[#FFFFFF]">
                {stats.onSaleCount}
              </span>
            </Link>
          </div>
        </div>
      )}

      {/* 2. OFERTAS */}
      {activeKey === 'ofertas' && (
        <div className="py-2">
          <div className="border-b border-[#BFBFBF]/70 px-4 py-2">
            <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#DC2626]">
              Ofertas &amp; Descontos Reais
            </span>
          </div>
          <ul className="py-1">
            <li>
              <Link
                to="/colecao/ofertas"
                onClick={onClose}
                role="menuitem"
                className="flex items-center justify-between px-4 py-2 text-xs font-bold text-[#DC2626] transition-colors hover:bg-[#F2F4F7]"
              >
                <span>Todas as Ofertas</span>
                <span className="bg-[#DC2626] px-1.5 py-0.5 text-[10px] font-bold text-[#FFFFFF]">
                  {stats.onSaleCount} peças
                </span>
              </Link>
            </li>
            <li>
              <Link
                to="/colecao/ofertas"
                onClick={onClose}
                role="menuitem"
                className="flex items-center justify-between px-4 py-2 text-xs font-medium text-[#000000] transition-colors hover:bg-[#F2F4F7]"
              >
                <span>Maiores Descontos</span>
                <span className="bg-[#DC2626] px-1.5 py-0.5 text-[10px] font-bold text-[#FFFFFF]">
                  -{stats.maxDiscount}% OFF
                </span>
              </Link>
            </li>
            {stats.saleCategories.map((cat) => (
              <li key={cat.slug}>
                <Link
                  to={`/colecao/${cat.slug}`}
                  onClick={onClose}
                  role="menuitem"
                  className="flex items-center justify-between px-4 py-2 text-xs font-medium text-[#000000] transition-colors hover:bg-[#F2F4F7]"
                >
                  <span>{cat.label} em Oferta</span>
                  <span className="font-semibold text-[#DC2626]">
                    {cat.saleCount}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="border-t border-[#BFBFBF]/70 px-4 pt-2 pb-1">
            <Link
              to="/colecao/ofertas"
              onClick={onClose}
              role="menuitem"
              className="flex items-center justify-between py-1 text-xs font-bold text-[#DC2626] hover:underline"
            >
              <span>+5% OFF extra no Pix</span>
              <ChevronRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      )}

      {/* 3. FEMININO */}
      {activeKey === 'feminino' && (
        <div className="py-2">
          <div className="border-b border-[#BFBFBF]/70 px-4 py-2">
            <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#000000]">
              Linha Feminina
            </span>
          </div>
          <ul className="py-1">
            <li>
              <Link
                to="/colecao/feminino"
                onClick={onClose}
                role="menuitem"
                className="flex items-center justify-between px-4 py-2 text-xs font-bold text-[#000000] transition-colors hover:bg-[#F2F4F7]"
              >
                <span>Ver Todo Feminino</span>
                <span className="text-[11px] font-semibold text-[#000000]">
                  {stats.femaleCount}
                </span>
              </Link>
            </li>
            {stats.femaleCategories.map((cat) => (
              <li key={cat.slug}>
                <Link
                  to={`/colecao/${cat.slug}`}
                  onClick={onClose}
                  role="menuitem"
                  className="flex items-center justify-between px-4 py-2 text-xs font-medium text-[#000000] transition-colors hover:bg-[#F2F4F7]"
                >
                  <span>{cat.label}</span>
                  <span className="text-[11px] text-[#000000]">
                    {cat.femaleCount}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          {stats.femaleSaleCount > 0 && (
            <div className="border-t border-[#BFBFBF]/70 pt-1">
              <Link
                to="/colecao/ofertas"
                onClick={onClose}
                role="menuitem"
                className="flex items-center justify-between px-4 py-2 text-xs font-bold text-[#DC2626] transition-colors hover:bg-[#F2F4F7]"
              >
                <span>Ofertas Femininas</span>
                <span className="bg-[#DC2626] px-1.5 py-0.5 text-[10px] font-bold text-[#FFFFFF]">
                  {stats.femaleSaleCount}
                </span>
              </Link>
            </div>
          )}
        </div>
      )}

      {/* 4. MASCULINO */}
      {activeKey === 'masculino' && (
        <div className="py-2">
          <div className="border-b border-[#BFBFBF]/70 px-4 py-2">
            <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#000000]">
              Linha Masculina
            </span>
          </div>
          <ul className="py-1">
            <li>
              <Link
                to="/colecao/masculino"
                onClick={onClose}
                role="menuitem"
                className="flex items-center justify-between px-4 py-2 text-xs font-bold text-[#000000] transition-colors hover:bg-[#F2F4F7]"
              >
                <span>Ver Todo Masculino</span>
                <span className="text-[11px] font-semibold text-[#000000]">
                  {stats.maleCount}
                </span>
              </Link>
            </li>
            {stats.maleCategories.map((cat) => (
              <li key={cat.slug}>
                <Link
                  to={`/colecao/${cat.slug}`}
                  onClick={onClose}
                  role="menuitem"
                  className="flex items-center justify-between px-4 py-2 text-xs font-medium text-[#000000] transition-colors hover:bg-[#F2F4F7]"
                >
                  <span>{cat.label}</span>
                  <span className="text-[11px] text-[#000000]">
                    {cat.maleCount}
                  </span>
                </Link>
              </li>
            ))}
            <li>
              <Link
                to="/colecao/masculino"
                onClick={onClose}
                role="menuitem"
                className="flex items-center justify-between px-4 py-2 text-xs font-medium text-[#000000] transition-colors hover:bg-[#F2F4F7]"
              >
                <span>Dry Fit, Ribana &amp; UV50</span>
                <ChevronRight className="h-3.5 w-3.5 text-[#000000]" />
              </Link>
            </li>
          </ul>
          {stats.maleSaleCount > 0 && (
            <div className="border-t border-[#BFBFBF]/70 pt-1">
              <Link
                to="/colecao/ofertas"
                onClick={onClose}
                role="menuitem"
                className="flex items-center justify-between px-4 py-2 text-xs font-bold text-[#DC2626] transition-colors hover:bg-[#F2F4F7]"
              >
                <span>Ofertas Masculinas</span>
                <span className="bg-[#DC2626] px-1.5 py-0.5 text-[10px] font-bold text-[#FFFFFF]">
                  {stats.maleSaleCount}
                </span>
              </Link>
            </div>
          )}
        </div>
      )}

      {/* 5. CONTATO */}
      {activeKey === 'contato' && (
        <div className="py-2">
          <div className="border-b border-[#BFBFBF]/70 px-4 py-2">
            <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#000000]">
              Contato &amp; Suporte
            </span>
          </div>
          <ul className="py-1">
            <li>
              <Link
                to="/contato"
                onClick={onClose}
                role="menuitem"
                className="flex items-center justify-between px-4 py-2 text-xs font-bold text-[#000000] transition-colors hover:bg-[#F2F4F7]"
              >
                <span>Página de Contato</span>
                <ChevronRight className="h-3.5 w-3.5 text-[#000000]" />
              </Link>
            </li>
            <li>
              <a
                href={siteInfo.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={onClose}
                role="menuitem"
                className="flex items-center justify-between gap-2 px-4 py-2 text-xs font-medium text-[#000000] transition-colors hover:bg-[#F2F4F7]"
              >
                <span className="inline-flex items-center gap-2">
                  <MessageCircle className="h-3.5 w-3.5 shrink-0 text-[#000000]" />
                  WhatsApp {siteInfo.whatsappDisplay}
                </span>
                <ExternalLink className="h-3 w-3 shrink-0 text-[#000000]" />
              </a>
            </li>
            <li>
              <a
                href={`mailto:${siteInfo.email}`}
                onClick={onClose}
                role="menuitem"
                className="flex items-center gap-2 px-4 py-2 text-xs font-medium text-[#000000] transition-colors hover:bg-[#F2F4F7]"
              >
                <Mail className="h-3.5 w-3.5 shrink-0 text-[#000000]" />
                <span className="truncate">{siteInfo.email}</span>
              </a>
            </li>
            <li>
              <a
                href={siteInfo.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={onClose}
                role="menuitem"
                className="flex items-center justify-between gap-2 px-4 py-2 text-xs font-medium text-[#000000] transition-colors hover:bg-[#F2F4F7]"
              >
                <span className="inline-flex items-center gap-2">
                  <Instagram className="h-3.5 w-3.5 shrink-0 text-[#000000]" />
                  {siteInfo.instagramHandle}
                </span>
                <ExternalLink className="h-3 w-3 shrink-0 text-[#000000]" />
              </a>
            </li>
            <li className="border-t border-[#BFBFBF]/70 mt-1 pt-1">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenSizeGuide();
                }}
                role="menuitem"
                className="flex w-full items-center gap-2 px-4 py-2 text-left text-xs font-medium text-[#000000] transition-colors hover:bg-[#F2F4F7]"
              >
                <Ruler className="h-3.5 w-3.5 shrink-0 text-[#000000]" />
                <span>Guia de Tamanhos</span>
              </button>
            </li>
            <li>
              <Link
                to="/politica-de-privacidade"
                onClick={onClose}
                role="menuitem"
                className="flex items-center gap-2 px-4 py-2 text-xs font-medium text-[#000000] transition-colors hover:bg-[#F2F4F7]"
              >
                <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[#000000]" />
                <span>Política de Privacidade</span>
              </Link>
            </li>
          </ul>
        </div>
      )}
    </div>
  );
}
