import { useCallback, useEffect, useMemo, useState } from 'react';
import Papa from 'papaparse';
import { PackageSearch } from 'lucide-react';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import FilterBar from './components/FilterBar.jsx';
import ProductCard from './components/ProductCard.jsx';
import ProductModal from './components/ProductModal.jsx';
import CartDrawer from './components/CartDrawer.jsx';
import CheckoutModal from './components/CheckoutModal.jsx';
import OrderHistoryModal from './components/OrderHistoryModal.jsx';
import Footer from './components/Footer.jsx';
import { GOOGLE_SHEET_CSV_URL } from './config.js';
import { DUMMY_PRODUCTS, load, normalizeProducts, save } from './utils.js';

export default function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');

  const [category, setCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('featured');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');

  const [cart, setCart] = useState(() => load('sc_cart', []));
  const [orders, setOrders] = useState(() => load('sc_orders', []));
  const [quickView, setQuickView] = useState(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [ordersOpen, setOrdersOpen] = useState(false);
  const [toast, setToast] = useState('');

  // Load products (Google Sheet CSV or built-in demo data)
  useEffect(() => {
    if (!GOOGLE_SHEET_CSV_URL) {
      setProducts(DUMMY_PRODUCTS);
      setLoading(false);
      return;
    }
    Papa.parse(GOOGLE_SHEET_CSV_URL, {
      download: true,
      header: true,
      skipEmptyLines: true,
      complete: (res) => {
        setProducts(normalizeProducts(res.data));
        setLoading(false);
      },
      error: () => {
        setLoadError('We could not load the latest products. Showing our demo collection instead.');
        setProducts(DUMMY_PRODUCTS);
        setLoading(false);
      },
    });
  }, []);

  useEffect(() => save('sc_cart', cart), [cart]);
  useEffect(() => save('sc_orders', orders), [orders]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(''), 2200);
    return () => clearTimeout(t);
  }, [toast]);

  const addToCart = useCallback((p, qty = 1) => {
    setCart((prev) => {
      const found = prev.find((i) => i.id === p.id);
      if (found) return prev.map((i) => (i.id === p.id ? { ...i, qty: Math.min(99, i.qty + qty) } : i));
      return [...prev, { id: p.id, name: p.name, price: p.price, image: p.image, category: p.category, qty }];
    });
    setToast(`${p.name} added to cart`);
  }, []);

  const changeQty = (id, qty) =>
    setCart((prev) => (qty < 1 ? prev.filter((i) => i.id !== id) : prev.map((i) => (i.id === id ? { ...i, qty: Math.min(99, qty) } : i))));
  const removeItem = (id) => setCart((prev) => prev.filter((i) => i.id !== id));

  const handlePlaced = (order) => {
    setOrders((prev) => [order, ...prev]);
    setCart([]);
  };

  const inCategory = useMemo(
    () => (category === 'All' ? products : products.filter((p) => p.category.toLowerCase() === category.toLowerCase())),
    [products, category]
  );

  const visible = useMemo(() => {
    const q = search.trim().toLowerCase();
    const min = minPrice === '' ? null : Number(minPrice);
    const max = maxPrice === '' ? null : Number(maxPrice);
    let list = inCategory.filter(
      (p) =>
        (!q || p.name.toLowerCase().includes(q) || p.id.toLowerCase().includes(q)) &&
        (min === null || p.price >= min) &&
        (max === null || p.price <= max)
    );
    if (sort === 'low') list = [...list].sort((a, b) => a.price - b.price);
    if (sort === 'high') list = [...list].sort((a, b) => b.price - a.price);
    return list;
  }, [inCategory, search, minPrice, maxPrice, sort]);

  const hasFilters = search || minPrice !== '' || maxPrice !== '' || sort !== 'featured';
  const clearFilters = () => {
    setSearch('');
    setMinPrice('');
    setMaxPrice('');
    setSort('featured');
  };

  const cartCount = cart.reduce((s, i) => s + i.qty, 0);

  return (
    <div className="min-h-screen">
      <Navbar
        cartCount={cartCount}
        orderCount={orders.length}
        onOpenCart={() => setCartOpen(true)}
        onOpenOrders={() => setOrdersOpen(true)}
      />
      <Hero />

      <main id="shop" className="mx-auto max-w-7xl scroll-mt-16 px-4 py-14 sm:px-6">
        <div className="mb-8 flex items-end justify-between gap-4">
          <h2 className="font-display text-4xl font-bold uppercase tracking-wide sm:text-5xl">The Collection</h2>
          {!loading && <p className="text-sm text-mute">{visible.length} {visible.length === 1 ? 'piece' : 'pieces'}</p>}
        </div>

        <FilterBar
          category={category} setCategory={setCategory}
          search={search} setSearch={setSearch}
          sort={sort} setSort={setSort}
          minPrice={minPrice} setMinPrice={setMinPrice}
          maxPrice={maxPrice} setMaxPrice={setMaxPrice}
          onClear={clearFilters} hasFilters={hasFilters}
        />

        {loadError && <p className="mt-6 border border-line bg-panel p-4 text-sm text-mute">{loadError}</p>}

        <div className="mt-10">
          {loading ? (
            <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="aspect-[4/6] animate-pulse border border-line bg-panel" />
              ))}
            </div>
          ) : inCategory.length === 0 ? (
            <div className="flex flex-col items-center gap-4 border border-dashed border-line px-6 py-24 text-center">
              <p className="font-display text-5xl font-bold uppercase leading-tight sm:text-7xl">
                New Collection
                <br />
                <span className="outline-text">Dropping Soon</span>
              </p>
              <p className="max-w-md text-sm text-mute">
                We are finishing the {category === 'All' ? 'next' : category} drop. Check back soon or browse what is available now.
              </p>
              {category !== 'All' && (
                <button onClick={() => setCategory('All')} className="bg-bone px-6 py-3 text-sm font-semibold text-ink transition hover:bg-white">
                  Browse all products
                </button>
              )}
            </div>
          ) : visible.length === 0 ? (
            <div className="flex flex-col items-center gap-4 border border-dashed border-line px-6 py-20 text-center">
              <PackageSearch size={44} className="text-mute" />
              <p className="font-display text-3xl uppercase">No products match</p>
              <p className="text-sm text-mute">Try a different name, ID or price range.</p>
              <button onClick={clearFilters} className="bg-bone px-6 py-3 text-sm font-semibold text-ink transition hover:bg-white">
                Clear search and filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-5 min-[480px]:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {visible.map((p) => (
                <ProductCard key={p.id} product={p} onQuickView={setQuickView} onAdd={addToCart} />
              ))}
            </div>
          )}
        </div>
      </main>

      <Footer />

      {quickView && <ProductModal product={quickView} onClose={() => setQuickView(null)} onAdd={addToCart} />}

      <CartDrawer
        open={cartOpen}
        cart={cart}
        onClose={() => setCartOpen(false)}
        onQty={changeQty}
        onRemove={removeItem}
        onCheckout={() => { setCartOpen(false); setCheckoutOpen(true); }}
      />

      {checkoutOpen && (
        <CheckoutModal cart={cart} onClose={() => setCheckoutOpen(false)} onPlaced={handlePlaced} />
      )}

      {ordersOpen && <OrderHistoryModal orders={orders} onClose={() => setOrdersOpen(false)} />}

      {toast && (
        <div role="status" className="fixed bottom-6 left-1/2 z-[60] -translate-x-1/2 animate-rise bg-bone px-5 py-3 text-sm font-semibold text-ink shadow-lg">
          {toast}
        </div>
      )}
    </div>
  );
}
