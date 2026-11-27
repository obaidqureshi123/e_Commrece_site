import { Eye, ShoppingBag } from 'lucide-react';
import SafeImage from './SafeImage.jsx';
import { formatPrice } from '../utils.js';

export default function ProductCard({ product, onQuickView, onAdd }) {
  return (
    <article className="group flex flex-col border border-line bg-panel transition hover:border-mute">
      <div className="relative aspect-[4/5] overflow-hidden bg-raised">
        <SafeImage
          src={product.image}
          name={product.name}
          className="h-full w-full object-cover transition duration-500 ease-out group-hover:scale-110"
        />
        <span className="absolute left-3 top-3 bg-ink/90 px-3 py-1 text-xs font-semibold text-bone">
          {product.category || 'Streetwear'}
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-3 p-4">
        <div>
          <h3 className="font-display text-xl font-semibold uppercase leading-tight tracking-wide">{product.name}</h3>
          <p className="mt-1 text-xs text-mute">{product.id}</p>
        </div>
        <p className="mt-auto font-display text-2xl font-semibold text-bone">{formatPrice(product.price)}</p>

        <div className="grid grid-cols-2 gap-2">
          <button
            onClick={() => onQuickView(product)}
            className="flex items-center justify-center gap-2 border border-line px-3 py-2.5 text-sm font-medium transition hover:border-bone"
          >
            <Eye size={16} /> Quick View
          </button>
          <button
            onClick={() => onAdd(product, 1)}
            className="flex items-center justify-center gap-2 bg-cobalt px-3 py-2.5 text-sm font-semibold text-white transition hover:bg-cobalt-dark"
          >
            <ShoppingBag size={16} /> Add to Cart
          </button>
        </div>
      </div>
    </article>
  );
}
