import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { catalog } from '../data/data';
import type { Product } from '../types/catalog';

const STORAGE_KEY = 'wolf-strong-proposta-3-cart';

export interface CartItem {
  key: string; // `${product.id}__${color}__${size}`
  product: Product;
  color: string;
  size: string;
  quantity: number;
}

export interface CartContextValue {
  items: CartItem[];
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  addItem: (
    product: Product,
    options?: { color?: string; size?: string; quantity?: number; openDrawer?: boolean }
  ) => void;
  removeItem: (key: string) => void;
  updateQuantity: (key: string, quantity: number) => void;
  clearCart: () => void;
  totalItems: number;
  subtotal: number;
  pixTotal: number;
}

const CartContext = createContext<CartContextValue | null>(null);

interface StoredCartEntry {
  key: string;
  productId: string;
  color: string;
  size: string;
  quantity: number;
}

function loadInitialCart(): CartItem[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];

    const byId = new Map(catalog.map((p) => [p.id, p]));
    const hydrated: CartItem[] = [];

    for (const entry of parsed) {
      if (!entry || typeof entry !== 'object') continue;
      const obj = entry as Partial<StoredCartEntry & CartItem>;
      const productId = obj.productId ?? obj.product?.id;
      if (!productId) continue;
      const product = byId.get(productId);
      if (!product) continue;

      const color =
        typeof obj.color === 'string' && obj.color.trim().length > 0
          ? obj.color
          : product.availableColors[0] ?? product.variants[0]?.color ?? 'Padrão';
      const size =
        typeof obj.size === 'string' && obj.size.trim().length > 0
          ? obj.size
          : product.availableSizes[0] ?? product.variants[0]?.size ?? 'Único';
      const quantity =
        typeof obj.quantity === 'number' && Number.isFinite(obj.quantity) && obj.quantity > 0
          ? Math.floor(obj.quantity)
          : 1;
      const key = `${product.id}__${color}__${size}`;

      hydrated.push({ key, product, color, size, quantity });
    }

    return hydrated;
  } catch {
    return [];
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(loadInitialCart);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    try {
      const serialized: StoredCartEntry[] = items.map((item) => ({
        key: item.key,
        productId: item.product.id,
        color: item.color,
        size: item.size,
        quantity: item.quantity,
      }));
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(serialized));
    } catch {
      // Ignore storage quota or private mode errors
    }
  }, [items]);

  const openCart = useCallback(() => setIsOpen(true), []);
  const closeCart = useCallback(() => setIsOpen(false), []);

  const addItem = useCallback(
    (
      product: Product,
      options?: { color?: string; size?: string; quantity?: number; openDrawer?: boolean }
    ) => {
      const color =
        options?.color && options.color.trim().length > 0
          ? options.color
          : product.availableColors[0] ?? product.variants[0]?.color ?? 'Padrão';
      const size =
        options?.size && options.size.trim().length > 0
          ? options.size
          : product.availableSizes[0] ?? product.variants[0]?.size ?? 'Único';
      const qtyToAdd = Math.max(1, Math.floor(options?.quantity ?? 1));
      const openDrawer = options?.openDrawer ?? true;
      const key = `${product.id}__${color}__${size}`;

      setItems((prev) => {
        const existingIndex = prev.findIndex((item) => item.key === key);
        if (existingIndex >= 0) {
          return prev.map((item, idx) =>
            idx === existingIndex
              ? { ...item, product, quantity: item.quantity + qtyToAdd }
              : item
          );
        }
        return [...prev, { key, product, color, size, quantity: qtyToAdd }];
      });

      if (openDrawer) {
        setIsOpen(true);
      }
    },
    []
  );

  const removeItem = useCallback((key: string) => {
    setItems((prev) => prev.filter((item) => item.key !== key));
  }, []);

  const updateQuantity = useCallback((key: string, quantity: number) => {
    const nextQty = Math.floor(quantity);
    if (nextQty <= 0) {
      setItems((prev) => prev.filter((item) => item.key !== key));
      return;
    }
    setItems((prev) =>
      prev.map((item) => (item.key === key ? { ...item, quantity: nextQty } : item))
    );
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const totalItems = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const subtotal = useMemo(
    () => Number(items.reduce((sum, item) => sum + item.product.price * item.quantity, 0).toFixed(2)),
    [items]
  );

  const pixTotal = useMemo(() => Number((subtotal * 0.95).toFixed(2)), [subtotal]);

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      isOpen,
      openCart,
      closeCart,
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
      totalItems,
      subtotal,
      pixTotal,
    }),
    [
      items,
      isOpen,
      openCart,
      closeCart,
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
      totalItems,
      subtotal,
      pixTotal,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return ctx;
}
