import { CURRENCY } from './config.js';

export const formatPrice = (n) =>
  `${CURRENCY} ${Number(n || 0).toLocaleString('en-PK')}`;

// Turns Google Drive share links into directly viewable image URLs.
export function toDirectImage(url) {
  if (!url) return '';
  const u = String(url).trim();
  if (!/drive\.google\.com|docs\.google\.com/.test(u)) return u;
  const m = u.match(/\/d\/([a-zA-Z0-9_-]+)/) || u.match(/[?&]id=([a-zA-Z0-9_-]+)/);
  return m ? `https://drive.google.com/thumbnail?id=${m[1]}&sz=w1200` : u;
}

// Stylish streetwear placeholder (inline SVG, never fails to load).
export function placeholderImage(label = 'STYLE CLOTHES') {
  const safe = String(label).replace(/[<>&"']/g, '').slice(0, 26).toUpperCase();
  const size = Math.max(38, Math.min(84, Math.floor(680 / (Math.max(safe.length, 1) * 0.52))));
  const svg =
    `<svg xmlns='http://www.w3.org/2000/svg' width='800' height='1000' viewBox='0 0 800 1000'>` +
    `<rect width='800' height='1000' fill='#181818'/>` +
    `<rect x='36' y='36' width='728' height='928' fill='none' stroke='#3552ff' stroke-width='4'/>` +
    `<text x='400' y='490' font-family='Impact, Arial Black, sans-serif' font-size='${size}' fill='#f2efe9' text-anchor='middle'>${safe}</text>` +
    `<text x='400' y='565' font-family='Arial, sans-serif' font-size='26' letter-spacing='9' fill='#8d8d8d' text-anchor='middle'>STYLE CLOTHES</text>` +
    `</svg>`;
  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
}

const pick = (row, name) => {
  const key = Object.keys(row).find((k) => k.trim().toLowerCase() === name.toLowerCase());
  return key ? String(row[key] ?? '').trim() : '';
};

// Converts raw CSV rows into clean product objects (Active only).
export function normalizeProducts(rows) {
  return rows
    .map((row) => ({
      id: pick(row, 'Product ID'),
      name: pick(row, 'Product Name'),
      category: pick(row, 'Product Category'),
      price: Number(pick(row, 'Amount').replace(/[^0-9.]/g, '')) || 0,
      description: pick(row, 'Description'),
      image: toDirectImage(pick(row, 'Image')),
      status: pick(row, 'Status'),
    }))
    .filter((p) => p.id && p.name && p.status.toLowerCase() === 'active');
}

export const DUMMY_PRODUCTS = [
  {
    id: 'SC-M001', name: 'Midnight Oversized Hoodie', category: 'Men', price: 6500,
    description: 'Heavyweight 400 GSM fleece hoodie with a dropped shoulder, boxy fit and a bold chest print. Built for cold nights and long walks.',
    image: '', status: 'Active',
  },
  {
    id: 'SC-M002', name: 'Street Cargo Pants', category: 'Men', price: 5200,
    description: 'Relaxed-fit cargo pants with six utility pockets, adjustable ankle toggles and a durable cotton twill finish.',
    image: '', status: 'Active',
  },
  {
    id: 'SC-W001', name: 'Rebel Crop Tee', category: 'Women', price: 2800,
    description: 'Soft cotton cropped tee with a vintage wash and a sharp graphic back print. Pairs with everything.',
    image: '', status: 'Active',
  },
  {
    id: 'SC-W002', name: 'Urban Puffer Jacket', category: 'Women', price: 9800,
    description: 'Lightweight cropped puffer with a high collar, matte finish and hidden zip pockets. Warm without the bulk.',
    image: '', status: 'Active',
  },
  {
    id: 'SC-K001', name: 'Mini Rider Joggers', category: 'Kids', price: 2400,
    description: 'Stretchy, comfortable joggers with an elastic waist and reinforced knees. Made for playground days.',
    image: '', status: 'Active',
  },
  {
    id: 'SC-K002', name: 'Little Legend Graphic Tee', category: 'Kids', price: 1600,
    description: 'Breathable cotton tee with a fun streetwear graphic. Pre-washed so it stays soft and keeps its colour.',
    image: '', status: 'Active',
  },
];

// Local storage helpers (safe against blocked / corrupt storage)
export const load = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};
export const save = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* ignore */
  }
};

// Unique, human-friendly order ids: SC-1042, SC-1043 ...
export function nextOrderId() {
  const n = Number(load('sc_order_counter', 1041)) + 1;
  save('sc_order_counter', n);
  return `SC-${n}`;
}
