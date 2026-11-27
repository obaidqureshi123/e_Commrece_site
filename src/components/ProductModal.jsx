import { useState } from 'react';
import { Minus, Plus, ShoppingBag } from 'lucide-react';
import Modal from './Modal.jsx';
import SafeImage from './SafeImage.jsx';
import { formatPrice } from '../utils.js';

export default function ProductModal({ product, onClose, onAdd }) {
  const [qty, setQty] = useState(1);

  return (
    <Modal title="Quick View" onClose={onClose} wide>
      <div className="grid md:grid-cols-2">
        <div className="aspect-[4/5] bg-raised md:aspect-auto md:min-h-[420px]">
          <SafeImage src={product.image} name={product.name} className="h-full w-full object-cover" />
        </div>

        <div className="flex flex-col gap-5 p-6">
          <div>
            <h3 className="font-display text-3xl font-semibold uppercase leading-tight">{product.name}</h3>
            <p className="mt-3 font-display text-3xl font-semibold">{formatPrice(product.price)}</p>
          </div>

          <dl className="grid grid-cols-2 gap-4 border-y border-line py-4 text-sm">
            <div>
              <dt className="text-mute">Product ID</dt>
              <dd className="mt-1 font-semibold">{product.id}</dd>
            </div>
            <div>
              <dt className="text-mute">Category</dt>
              <dd className="mt-1 font-semibold">{product.category || 'Streetwear'}</dd>
            </div>
          </dl>

          <p className="text-sm leading-relaxed text-bone/80">
            {product.description || 'Premium streetwear piece from the latest Style Clothes drop.'}
          </p>

          <div className="mt-auto space-y-3">
            <div className="flex items-center gap-4">
              <span className="text-sm text-mute">Quantity</span>
              <div className="flex items-center border border-line">
                <button onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Decrease quantity" className="p-3 transition hover:bg-raised">
                  <Minus size={16} />
                </button>
                <span className="w-12 text-center font-semibold">{qty}</span>
                <button onClick={() => setQty((q) => Math.min(99, q + 1))} aria-label="Increase quantity" className="p-3 transition hover:bg-raised">
                  <Plus size={16} />
                </button>
              </div>
            </div>
            <button
              onClick={() => { onAdd(product, qty); onClose(); }}
              className="flex w-full items-center justify-center gap-2 bg-cobalt px-6 py-4 font-display text-lg font-semibold uppercase tracking-wider text-white transition hover:bg-cobalt-dark"
            >
              <ShoppingBag size={20} /> Add to Cart - {formatPrice(product.price * qty)}
            </button>
          </div>
        </div>
      </div>
    </Modal>
  );
}
