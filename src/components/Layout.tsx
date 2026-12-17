import {
  ArrowUpRight,
  ChevronDown,
  Instagram,
  Mail,
  Menu,
  MessageCircle,
  Phone,
  Ruler,
  Search,
  ShoppingBag,
  X,
} from 'lucide-react';
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type FocusEvent,
  type ReactNode,
} from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { categories, siteInfo } from '../data/data';
import HeaderNavPreview, { type NavPreviewKey } from './HeaderNavPreview';

interface LayoutProps {
  children: ReactNode;
  onOpenSearch: () => void;
  onOpenSizeGuide: () => void;
}

interface NavItem {
  label: string;
  to: string;
  previewKey: NavPreviewKey;
  highlight?: boolean;
}

const NAV_ITEMS: NavItem[] = [
  { label: 'Coleções', to: '/colecao/todos', previewKey: 'colecoes' },
  { label: 'Ofertas', to: '/colecao/ofertas', previewKey: 'ofertas', highlight: true },
  { label: 'Feminino', to: '/colecao/feminino', previewKey: 'feminino' },
  { label: 'Masculino', to: '/colecao/masculino', previewKey: 'masculino' },
  { label: 'Contato', to: '/contato', previewKey: 'contato' },
];

export default function Layout({
  children,
  onOpenSearch,
  onOpenSizeGuide,
}: LayoutProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activePreview, setActivePreview] = useState<NavPreviewKey | null>(null);
  const closeTimerRef = useRef<number | null>(null);
  const headerRef = useRef<HTMLElement | null>(null);
  const location = useLocation();
  const { totalItems, openCart } = useCart();

  const cancelScheduledClose = useCallback(() => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }, []);

  const openPreview = useCallback(
    (key: NavPreviewKey) => {
      cancelScheduledClose();
      setActivePreview(key);
    },
    [cancelScheduledClose]
  );

  const scheduleClose = useCallback(() => {
    cancelScheduledClose();
    closeTimerRef.current = window.setTimeout(() => {
      setActivePreview(null);
      closeTimerRef.current = null;
    }, 150);
  }, [cancelScheduledClose]);

  const closePreviewImmediately = useCallback(() => {
    cancelScheduledClose();
    setActivePreview(null);
  }, [cancelScheduledClose]);

  useEffect(() => {
    closePreviewImmediately();
  }, [location.pathname, closePreviewImmediately]);

  useEffect(() => {
    if (!activePreview) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closePreviewImmediately();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activePreview, closePreviewImmediately]);

  useEffect(() => () => cancelScheduledClose(), [cancelScheduledClose]);

  const handleHeaderBlur = (event: FocusEvent<HTMLElement>) => {
    const nextTarget = event.relatedTarget as Node | null;
    if (
      activePreview &&
      headerRef.current &&
      (!nextTarget || !headerRef.current.contains(nextTarget))
    ) {
      closePreviewImmediately();
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#FFFFFF] text-[#000000]">
      {/* Top Announcement Bar */}
      <div className="border-b border-[#071A3C] bg-[#0B2553] px-4 py-2 text-[#FFFFFF]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 text-[11px] font-medium tracking-[0.12em]">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 uppercase">
            <span>
              <strong className="font-bold text-[#FFFFFF]">5% OFF</strong>{' '}
              <span className="text-[#BFBFBF]">NO PIX</span>
            </span>
            <span className="hidden text-[#BFBFBF]/45 sm:inline">|</span>
            <span className="hidden text-[#FFFFFF]/90 sm:inline">
              FRETE GRÁTIS ACIMA DE R$30,00
            </span>
            <span className="hidden text-[#BFBFBF]/45 md:inline">|</span>
            <span className="hidden text-[#BFBFBF] md:inline">
              TROCA EM ATÉ 7 DIAS
            </span>
          </div>
          <Link
            to="/colecao/ofertas"
            className="inline-flex items-center gap-1 font-semibold uppercase tracking-[0.14em] text-[#FFFFFF] transition-colors hover:text-[#BFBFBF]"
          >
            Ver Ofertas (28% a 49% OFF)
            <ArrowUpRight className="h-3.5 w-3.5 text-[#BFBFBF]" />
          </Link>
        </div>
      </div>

      {/* Sticky Header */}
      <header
        ref={headerRef}
        onBlur={handleHeaderBlur}
        className="sticky top-0 z-40 border-b border-[#BFBFBF] bg-[#FFFFFF]/95 backdrop-blur-md"
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          {/* Logo */}
          <Link
            to="/"
            onClick={closePreviewImmediately}
            onMouseEnter={scheduleClose}
            className="flex shrink-0 items-center gap-2.5"
            aria-label="Wolf Strong — Página inicial"
          >
            <img
              src={siteInfo.logo}
              alt="Wolf Strong"
              className="h-11 w-11 object-contain"
            />
            <span className="block font-display text-2xl font-extrabold uppercase leading-none tracking-tight text-[#000000]">
              WOLF STRONG
            </span>
          </Link>

          {/* Desktop Navigation with Dropdown List */}
          <nav
            aria-label="Navegação principal"
            className="hidden h-full items-center gap-7 lg:flex"
          >
            {NAV_ITEMS.map((item) => {
              const isPreviewing = activePreview === item.previewKey;
              return (
                <div
                  key={item.to}
                  className="relative flex h-full items-center"
                  onMouseEnter={() => openPreview(item.previewKey)}
                  onMouseLeave={scheduleClose}
                >
                  <NavLink
                    to={item.to}
                    onFocus={() => openPreview(item.previewKey)}
                    onClick={closePreviewImmediately}
                    aria-haspopup="menu"
                    aria-expanded={isPreviewing}
                    className={({ isActive }) =>
                      `relative inline-flex h-full items-center gap-1 text-xs font-semibold uppercase tracking-[0.15em] text-[#000000] transition-colors ${
                        isPreviewing
                          ? 'after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:bg-[#0B2553]'
                          : isActive
                            ? 'after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:bg-[#0B2553]'
                            : item.highlight
                              ? 'font-bold'
                              : ''
                      }`
                    }
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`h-3 w-3 text-[#000000] transition-transform duration-200 ${
                        isPreviewing ? 'rotate-180' : ''
                      }`}
                    />
                  </NavLink>

                  {isPreviewing && (
                    <HeaderNavPreview
                      activeKey={item.previewKey}
                      onClose={closePreviewImmediately}
                      onOpenSizeGuide={onOpenSizeGuide}
                    />
                  )}
                </div>
              );
            })}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2" onMouseEnter={scheduleClose}>
            <button
              type="button"
              onClick={onOpenSearch}
              className="inline-flex h-10 items-center gap-2 border border-[#BFBFBF] bg-[#FFFFFF] px-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#000000] transition-colors hover:border-[#0B2553] hover:bg-[#F2F4F7]"
              aria-label="Abrir busca"
            >
              <Search className="h-4 w-4 text-[#000000]" />
              <span className="hidden sm:inline">Buscar</span>
            </button>

            <button
              type="button"
              onClick={onOpenSizeGuide}
              className="hidden h-10 items-center gap-1.5 border border-[#BFBFBF] bg-[#FFFFFF] px-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#000000] transition-colors hover:border-[#0B2553] hover:bg-[#F2F4F7] xl:inline-flex"
              aria-label="Abrir guia de tamanhos"
            >
              <Ruler className="h-3.5 w-3.5 text-[#000000]" />
              Tamanhos
            </button>

            <button
              type="button"
              onClick={openCart}
              data-testid="header-cart-button"
              className="relative inline-flex h-10 items-center gap-1.5 bg-[#0B2553] px-3.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#FFFFFF] transition-colors hover:bg-[#071A3C]"
              aria-label={`Abrir carrinho (${totalItems} ${totalItems === 1 ? 'peça' : 'peças'})`}
            >
              <ShoppingBag className="h-4 w-4 text-[#FFFFFF]" />
              <span className="hidden md:inline">Carrinho</span>
              <span
                data-testid="header-cart-badge"
                className="inline-flex h-5 min-w-[20px] items-center justify-center bg-[#FFFFFF] px-1 text-[10px] font-bold text-[#0B2553]"
              >
                {totalItems}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="flex h-10 w-10 items-center justify-center border border-[#BFBFBF] bg-[#FFFFFF] text-[#000000] lg:hidden"
              aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="border-t border-[#BFBFBF] bg-[#FFFFFF] px-4 py-5 lg:hidden">
            <nav aria-label="Navegação mobile" className="flex flex-col space-y-3">
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={() => setMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    `border-b border-[#BFBFBF]/60 pb-2.5 text-sm font-semibold uppercase tracking-[0.14em] text-[#000000] ${
                      isActive || item.highlight ? 'font-bold' : ''
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  openCart();
                }}
                className="flex items-center justify-between border-b border-[#BFBFBF]/60 pb-2.5 text-left text-sm font-semibold uppercase tracking-[0.14em] text-[#000000]"
              >
                <span className="inline-flex items-center gap-2">
                  <ShoppingBag className="h-4 w-4 text-[#000000]" />
                  Carrinho
                </span>
                <span className="bg-[#0B2553] px-2 py-0.5 text-xs font-bold text-[#FFFFFF]">
                  {totalItems}
                </span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenSizeGuide();
                }}
                className="flex items-center gap-2 pb-1 text-left text-sm font-semibold uppercase tracking-[0.14em] text-[#000000]"
              >
                <Ruler className="h-4 w-4 text-[#000000]" />
                Guia de Tamanhos
              </button>
            </nav>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1">{children}</main>

      {/* Footer */}
      <footer className="border-t border-[#BFBFBF] bg-[#FFFFFF] text-[#000000]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
            {/* Brand Column */}
            <div className="lg:col-span-4">
              <Link to="/" className="inline-flex items-center gap-3">
                <img
                  src={siteInfo.logo}
                  alt={siteInfo.brandName}
                  className="h-14 w-14 object-contain"
                />
                <div>
                  <span className="block font-display text-3xl font-extrabold uppercase tracking-tight text-[#000000]">
                    {siteInfo.brandName}
                  </span>
                  <span className="block text-[10px] font-semibold uppercase tracking-[0.22em] text-[#000000]">
                    CNPJ {siteInfo.cnpj}
                  </span>
                </div>
              </Link>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#000000]">
                {siteInfo.tagline}
              </p>
              <div className="mt-5 flex flex-wrap gap-2.5">
                <a
                  href={siteInfo.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-[#0B2553] bg-[#0B2553] px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#FFFFFF] transition-colors hover:border-[#071A3C] hover:bg-[#071A3C]"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  WhatsApp
                </a>
                <a
                  href={siteInfo.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-[#BFBFBF] bg-[#F2F4F7] px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#000000] transition-colors hover:border-[#0B2553] hover:bg-[#FFFFFF]"
                >
                  <Instagram className="h-3.5 w-3.5 text-[#000000]" />
                  {siteInfo.instagramHandle}
                </a>
              </div>
            </div>

            {/* Categorias Column */}
            <div className="lg:col-span-3">
              <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#000000]">
                Categorias
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {categories.map((cat) => (
                  <li key={cat.slug}>
                    <Link
                      to={`/colecao/${cat.slug}`}
                      className="text-[#000000] transition-opacity hover:opacity-70"
                    >
                      {cat.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    to="/colecao/ofertas"
                    className="font-semibold text-[#000000] transition-opacity hover:opacity-70"
                  >
                    Ofertas Reais
                  </Link>
                </li>
              </ul>
            </div>

            {/* Institucional Column */}
            <div className="lg:col-span-2">
              <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#000000]">
                Institucional
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <Link
                    to="/colecao/todos"
                    className="text-[#000000] transition-opacity hover:opacity-70"
                  >
                    Catálogo Completo
                  </Link>
                </li>
                <li>
                  <Link
                    to="/colecao/feminino"
                    className="text-[#000000] transition-opacity hover:opacity-70"
                  >
                    Linha Feminina
                  </Link>
                </li>
                <li>
                  <Link
                    to="/colecao/masculino"
                    className="text-[#000000] transition-opacity hover:opacity-70"
                  >
                    Linha Masculina
                  </Link>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onOpenSizeGuide}
                    className="text-left text-[#000000] transition-opacity hover:opacity-70"
                  >
                    Guia de Tamanhos
                  </button>
                </li>
                <li>
                  <Link
                    to="/contato"
                    className="text-[#000000] transition-opacity hover:opacity-70"
                  >
                    Contato
                  </Link>
                </li>
                <li>
                  <Link
                    to="/politica-de-privacidade"
                    className="text-[#000000] transition-opacity hover:opacity-70"
                  >
                    Política de Privacidade
                  </Link>
                </li>
              </ul>
            </div>

            {/* Atendimento Column */}
            <div className="lg:col-span-3">
              <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#000000]">
                Atendimento Oficial
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-[#000000]">
                <li>
                  <a
                    href={siteInfo.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-[#000000] transition-opacity hover:opacity-70"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0 text-[#000000]" />
                    <span>WhatsApp: {siteInfo.whatsappDisplay}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={siteInfo.phoneHref}
                    className="inline-flex items-center gap-2 text-[#000000] transition-opacity hover:opacity-70"
                  >
                    <Phone className="h-4 w-4 shrink-0 text-[#000000]" />
                    <span>{siteInfo.whatsappDisplay}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${siteInfo.email}`}
                    className="inline-flex items-center gap-2 break-all text-[#000000] transition-opacity hover:opacity-70"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-[#000000]" />
                    <span>{siteInfo.email}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={siteInfo.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-[#000000] transition-opacity hover:opacity-70"
                  >
                    <Instagram className="h-4 w-4 shrink-0 text-[#000000]" />
                    <span>{siteInfo.instagramHandle}</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Payment & Shipping Badges */}
          <div className="mt-12 grid grid-cols-1 gap-6 border-y border-[#BFBFBF] py-6 md:grid-cols-2">
            <div>
              <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.2em] text-[#000000]">
                Formas de Pagamento
              </p>
              <div className="flex flex-wrap items-center gap-2">
                {siteInfo.paymentBadges.map((badge, index) => (
                  <img
                    key={badge}
                    src={badge}
                    alt={`Meio de pagamento ${index + 1}`}
                    loading="lazy"
                    className="h-7 w-auto border border-[#BFBFBF] bg-[#FFFFFF] object-contain p-0.5"
                  />
                ))}
              </div>
            </div>
            <div className="md:text-right">
              <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.2em] text-[#000000]">
                Logística &amp; Envio
              </p>
              <div className="flex flex-wrap items-center gap-2 md:justify-end">
                {siteInfo.shippingBadges.map((badge, index) => (
                  <img
                    key={badge}
                    src={badge}
                    alt={`Opção de envio ${index + 1}`}
                    loading="lazy"
                    className="h-8 w-auto border border-[#BFBFBF] bg-[#FFFFFF] object-contain p-1"
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Bottom Legal Row */}
          <div className="mt-6 flex flex-col items-start justify-between gap-3 text-xs text-[#000000] sm:flex-row sm:items-center">
            <p>
              © {new Date().getFullYear()} {siteInfo.brandName} · CNPJ {siteInfo.cnpj}.
              Todos os direitos reservados.
            </p>
            <div className="flex items-center gap-4">
              <Link
                to="/politica-de-privacidade"
                className="text-[#000000] transition-opacity hover:opacity-70"
              >
                Privacidade
              </Link>
              <Link
                to="/contato"
                className="text-[#000000] transition-opacity hover:opacity-70"
              >
                Atendimento
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
