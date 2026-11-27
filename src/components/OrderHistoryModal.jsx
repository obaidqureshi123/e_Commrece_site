import { PackageOpen } from 'lucide-react';
import Modal from './Modal.jsx';
import { formatPrice } from '../utils.js';

export default function OrderHistoryModal({ orders, onClose }) {
  return (
    <Modal title="My Orders" onClose={onClose}>
      {orders.length === 0 ? (
        <div className="flex flex-col items-center gap-3 p-10 text-center">
          <PackageOpen size={44} className="text-mute" />
          <p className="font-display text-2xl uppercase">No orders yet</p>
          <p className="text-sm text-mute">Orders you place on this device will show up here.</p>
        </div>
      ) : (
        <ul className="divide-y divide-line">
          {orders.map((o) => (
            <li key={o.id} className="space-y-3 p-5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-display text-xl font-semibold uppercase tracking-wide">{o.id}</h3>
                <span className="text-xs text-mute">
                  {new Date(o.date).toLocaleString('en-GB', { dateStyle: 'medium', timeStyle: 'short' })}
                </span>
              </div>

              <ul className="space-y-1 text-sm">
                {o.items.map((i) => (
                  <li key={i.id} className="flex justify-between gap-3">
                    <span className="text-bone/80">
                      {i.name} <span className="text-mute">({i.id}) x{i.qty}</span>
                    </span>
                    <span>{formatPrice(i.price * i.qty)}</span>
                  </li>
                ))}
              </ul>

              <div className="grid gap-1 border-t border-line pt-3 text-sm text-mute">
                <p>{o.name} - {o.phone}</p>
                <p>{o.address}, {o.city}</p>
                {o.note && <p>Note: {o.note}</p>}
              </div>

              <p className="flex justify-between border-t border-line pt-3 font-semibold">
                <span>Total</span>
                <span>{formatPrice(o.total)}</span>
              </p>
            </li>
          ))}
        </ul>
      )}
    </Modal>
  );
}
