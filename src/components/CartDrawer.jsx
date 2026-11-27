import { useEffect } from 'react';
import { Minus, Plus, Trash2, X, ShoppingBag } from 'lucide-react';
import SafeImage from './SafeImage.jsx';
import { formatPrice } from '../utils.js';

export default function CartDrawer({ open, cart, onClose, onQty, onRemove, onCheckout }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [open, onClose]);

  if (!open) return null;
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);

  return (
    <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label="Shopping cart">
      <div className="absolute inset-0 animate-fade bg-black/80" onClick={onClose} />
      <aside className="absolute right-0 top-0 flex h-full w-full max-w-md animate-slideIn flex-col border-l border-line bg-panel">
        <div className="flex items-center justify-between border-b border-line px-5 py-4">
          <h2 className="font-display text-xl font-semibold uppercase tracking-wide">Your Cart ({cart.length})</h2>
          <button onClick={onClose} aria-label="Close cart" className="p-1 text-mute transition hover:text-bone">
            <X size={22} />
          </button>
        </div>

        {cart.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 p-8 text-center">
            <ShoppingBag size={44} className="text-mute" />
            <p className="font-display text-2xl uppercase">Your cart is empty</p>
            <p className="text-sm text-mute">Add a piece from the latest drop to get started.</p>
            <button onClick={onClose} className="bg-bone px-6 py-3 text-sm font-semibold text-ink transition hover:bg-white">
              Keep shopping
            </button>
          </div>
        ) : (
          <>
            <ul className="flex-1 divide-y divide-line overflow-y-auto">
              {cart.map((item) => (
                <li key={item.id} className="flex gap-4 p-5">
                  <div className="h-24 w-20 shrink-0 overflow-hidden bg-raised">
                    <SafeImage src={item.image} name={item.name} className="h-full w-full object-cover" />
                  </div>
                  <div className="flex min-w-0 flex-1 flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <h3 className="truncate font-display text-lg font-semibold uppercase">{item.name}</h3>
                        <p className="text-xs text-mute">{item.id}</p>
                      </div>
                      <button onClick={() => onRemove(item.id)} aria-label={`Remove ${item.name}`} className="p-1 text-mute transition hover:text-red-400">
                        <Trash2 size={18} />
                      </button>
                    </div>
                    <div className="mt-auto flex items-center justify-between pt-2">
                      <div className="flex items-center border border-line">
                        <button onClick={() => onQty(item.id, item.qty - 1)} aria-label="Decrease quantity" className="p-2 transition hover:bg-raised">
                          <Minus size={14} />
                        </button>
                        <span className="w-9 text-center text-sm font-semibold">{item.qty}</span>
                        <button onClick={() => onQty(item.id, item.qty + 1)} aria-label="Increase quantity" className="p-2 transition hover:bg-raised">
                          <Plus size={14} />
                        </button>
                      </div>
                      <p className="font-semibold">{formatPrice(item.price * item.qty)}</p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <div className="space-y-4 border-t border-line p-5">
              <div className="flex items-center justify-between">
                <span className="text-mute">Total bill</span>
                <span className="font-display text-3xl font-semibold">{formatPrice(total)}</span>
              </div>
              <button
                onClick={onCheckout}
                className="w-full bg-cobalt px-6 py-4 font-display text-lg font-semibold uppercase tracking-wider text-white transition hover:bg-cobalt-dark"
              >
                Checkout
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
