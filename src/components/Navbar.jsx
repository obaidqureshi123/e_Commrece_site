import { ShoppingBag, ClipboardList } from 'lucide-react';

export default function Navbar({ cartCount, orderCount, onOpenCart, onOpenOrders }) {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-ink/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        <a href="#top" className="font-display text-2xl font-bold uppercase leading-none tracking-wider">
          Style<span className="text-cobalt">.</span>Clothes
        </a>

        <nav className="flex items-center gap-1 sm:gap-2">
          <a href="#shop" className="hidden px-3 py-2 text-sm font-medium text-mute transition hover:text-bone sm:block">
            Shop
          </a>
          <button
            onClick={onOpenOrders}
            className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-mute transition hover:text-bone"
          >
            <ClipboardList size={20} />
            <span className="hidden sm:inline">My Orders</span>
            {orderCount > 0 && <span className="text-xs text-bone">({orderCount})</span>}
          </button>
          <button
            onClick={onOpenCart}
            aria-label="Open cart"
            className="relative flex items-center gap-2 bg-bone px-4 py-2 text-sm font-semibold text-ink transition hover:bg-white"
          >
            <ShoppingBag size={18} />
            <span>Cart</span>
            {cartCount > 0 && (
              <span className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center bg-cobalt px-1 text-xs font-bold text-white">
                {cartCount}
              </span>
            )}
          </button>
        </nav>
      </div>
    </header>
  );
}
