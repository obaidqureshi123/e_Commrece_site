import { useState } from 'react';
import { CheckCircle2, MessageCircle } from 'lucide-react';
import Modal from './Modal.jsx';
import { ORDERS_SCRIPT_URL, WHATSAPP_NUMBER } from '../config.js';
import { formatPrice, nextOrderId } from '../utils.js';

function buildWhatsAppUrl(order) {
  const items = order.items
    .map((i, n) => `${n + 1}. [${i.id}] ${i.name} x${i.qty} - ${formatPrice(i.price * i.qty)}`)
    .join('\n');

  const text =
    `Assalam-o-Alaikum Style Clothes! 🛍️ A lovely customer has just placed a new order.\n\n` +
    `*Order ID:* ${order.id}\n` +
    `*Name:* ${order.name}\n` +
    `*Phone:* ${order.phone}\n` +
    `*City:* ${order.city}\n` +
    `*Address:* ${order.address}\n` +
    `*Note:* ${order.note || 'No note'}\n\n` +
    `*Items:*\n${items}\n\n` +
    `*Total Bill:* ${formatPrice(order.total)}\n\n` +
    `Thank you! 🖤`;

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

export default function CheckoutModal({ cart, onClose, onPlaced }) {
  const [form, setForm] = useState({ name: '', phone: '', city: '', address: '', note: '' });
  const [errors, setErrors] = useState({});
  const [placed, setPlaced] = useState(null);

  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const validate = () => {
    const err = {};
    if (!form.name.trim()) err.name = 'Please enter your full name.';
    if (form.phone.replace(/\D/g, '').length < 10) err.phone = 'Enter a valid phone number (at least 10 digits).';
    if (!form.city.trim()) err.city = 'Please enter your city.';
    if (form.address.trim().length < 8) err.address = 'Please enter your full delivery address.';
    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const confirm = (e) => {
    e.preventDefault();
    if (!validate() || cart.length === 0) return;

    const order = {
      id: nextOrderId(),
      date: new Date().toISOString(),
      name: form.name.trim(),
      phone: form.phone.trim(),
      city: form.city.trim(),
      address: form.address.trim(),
      note: form.note.trim(),
      items: cart.map((i) => ({ id: i.id, name: i.name, qty: i.qty, price: i.price })),
      total,
    };

    // 1) Open WhatsApp right away (inside the click so browsers don't block it)
    const waUrl = buildWhatsAppUrl(order);
    window.open(waUrl, '_blank', 'noopener,noreferrer');

    // 2) Save to Google Sheet via Apps Script (fire and forget, no-cors)
    if (ORDERS_SCRIPT_URL) {
      fetch(ORDERS_SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({
          orderId: order.id,
          date: new Date(order.date).toLocaleString('en-GB'),
          name: order.name,
          phone: order.phone,
          city: order.city,
          address: order.address,
          note: order.note,
          items: order.items.map((i) => `[${i.id}] ${i.name} x${i.qty} @ ${i.price}`).join(' | '),
          total: order.total,
        }),
      }).catch(() => {});
    }

    // 3) Save locally and clear the cart
    onPlaced(order);
    setPlaced({ order, waUrl });
  };

  const input = (k) =>
    `w-full border bg-ink px-3 py-3 text-sm text-bone placeholder:text-mute focus:border-cobalt focus:outline-none ${
      errors[k] ? 'border-red-500' : 'border-line'
    }`;

  if (placed) {
    return (
      <Modal title="Order placed" onClose={onClose}>
        <div className="flex flex-col items-center gap-4 p-8 text-center">
          <CheckCircle2 size={56} className="text-cobalt" />
          <h3 className="font-display text-3xl font-semibold uppercase">Thank you, {placed.order.name.split(' ')[0]}!</h3>
          <p className="text-sm text-mute">
            Your order <span className="font-semibold text-bone">{placed.order.id}</span> is saved. Send the pre-filled WhatsApp
            message to confirm it with us. You can view it anytime in My Orders.
          </p>
          <a
            href={placed.waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-cobalt px-6 py-3 text-sm font-semibold text-white transition hover:bg-cobalt-dark"
          >
            <MessageCircle size={18} /> Open WhatsApp again
          </a>
          <button onClick={onClose} className="text-sm text-mute underline underline-offset-4 hover:text-bone">
            Continue shopping
          </button>
        </div>
      </Modal>
    );
  }

  return (
    <Modal title="Checkout" onClose={onClose}>
      <form onSubmit={confirm} noValidate className="space-y-4 p-6">
        <div className="space-y-1">
          <label htmlFor="co-name" className="text-sm text-mute">Full name</label>
          <input id="co-name" value={form.name} onChange={set('name')} placeholder="e.g. Ali Khan" className={input('name')} />
          {errors.name && <p className="text-xs text-red-400">{errors.name}</p>}
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1">
            <label htmlFor="co-phone" className="text-sm text-mute">Phone number</label>
            <input id="co-phone" type="tel" value={form.phone} onChange={set('phone')} placeholder="03XX XXXXXXX" className={input('phone')} />
            {errors.phone && <p className="text-xs text-red-400">{errors.phone}</p>}
          </div>
          <div className="space-y-1">
            <label htmlFor="co-city" className="text-sm text-mute">City</label>
            <input id="co-city" value={form.city} onChange={set('city')} placeholder="e.g. Karachi" className={input('city')} />
            {errors.city && <p className="text-xs text-red-400">{errors.city}</p>}
          </div>
        </div>

        <div className="space-y-1">
          <label htmlFor="co-address" className="text-sm text-mute">Full delivery address</label>
          <textarea id="co-address" rows={3} value={form.address} onChange={set('address')} placeholder="House / flat no., street, area" className={input('address')} />
          {errors.address && <p className="text-xs text-red-400">{errors.address}</p>}
        </div>

        <div className="space-y-1">
          <label htmlFor="co-note" className="text-sm text-mute">Order note (optional)</label>
          <textarea id="co-note" rows={2} value={form.note} onChange={set('note')} placeholder="Size, colour or delivery instructions" className={input('note')} />
        </div>

        <div className="space-y-2 border border-line bg-ink p-4 text-sm">
          {cart.map((i) => (
            <div key={i.id} className="flex justify-between gap-3">
              <span className="text-bone/80">{i.name} x{i.qty}</span>
              <span>{formatPrice(i.price * i.qty)}</span>
            </div>
          ))}
          <div className="flex items-center justify-between border-t border-line pt-3">
            <span className="text-mute">Total bill</span>
            <span className="font-display text-2xl font-semibold">{formatPrice(total)}</span>
          </div>
        </div>

        <button
          type="submit"
          className="w-full bg-cobalt px-6 py-4 font-display text-lg font-semibold uppercase tracking-wider text-white transition hover:bg-cobalt-dark"
        >
          Confirm Order
        </button>
        <p className="text-center text-xs text-mute">Payment is on delivery. WhatsApp opens with your order details.</p>
      </form>
    </Modal>
  );
}
