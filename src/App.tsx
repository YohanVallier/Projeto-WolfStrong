import { useState } from 'react';
import { HashRouter, Navigate, Route, Routes } from 'react-router-dom';
import CartDrawer from './components/CartDrawer';
import Layout from './components/Layout';
import QuickViewModal from './components/QuickViewModal';
import ScrollToTop from './components/ScrollToTop';
import SearchModal from './components/SearchModal';
import SizeGuideModal from './components/SizeGuideModal';
import { CartProvider } from './context/CartContext';
import CollectionPage from './pages/CollectionPage';
import ContactPage from './pages/ContactPage';
import HomePage from './pages/HomePage';
import PrivacyPage from './pages/PrivacyPage';
import ProductDetailPage from './pages/ProductDetailPage';
import type { Product } from './types/catalog';

export default function App() {
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  const [sizeGuideProduct, setSizeGuideProduct] = useState<Product | null>(null);

  const handleOpenSizeGuide = (product?: Product) => {
    setSizeGuideProduct(product ?? null);
    setSizeGuideOpen(true);
  };

  return (
    <HashRouter>
      <CartProvider>
        <ScrollToTop />
        <Layout
          onOpenSearch={() => setSearchOpen(true)}
          onOpenSizeGuide={() => handleOpenSizeGuide()}
        >
          <Routes>
            <Route
              path="/"
              element={<HomePage onQuickView={(p) => setQuickViewProduct(p)} />}
            />
            <Route
              path="/colecao/:slug"
              element={<CollectionPage onQuickView={(p) => setQuickViewProduct(p)} />}
            />
            <Route
              path="/produto/:slug"
              element={
                <ProductDetailPage
                  onOpenSizeGuide={(p) => handleOpenSizeGuide(p)}
                  onQuickView={(p) => setQuickViewProduct(p)}
                />
              }
            />
            <Route path="/contato" element={<ContactPage />} />
            <Route path="/politica-de-privacidade" element={<PrivacyPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Layout>

        <CartDrawer />

        <QuickViewModal
          product={quickViewProduct}
          onClose={() => setQuickViewProduct(null)}
          onOpenSizeGuide={(p) => {
            setQuickViewProduct(null);
            handleOpenSizeGuide(p);
          }}
        />

        <SizeGuideModal
          isOpen={sizeGuideOpen}
          onClose={() => setSizeGuideOpen(false)}
          product={sizeGuideProduct}
        />

        <SearchModal
          isOpen={searchOpen}
          onClose={() => setSearchOpen(false)}
        />
      </CartProvider>
    </HashRouter>
  );
}
