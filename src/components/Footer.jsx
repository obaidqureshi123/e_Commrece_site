import { MessageCircle } from 'lucide-react';
import { WHATSAPP_NUMBER } from '../config.js';

export default function Footer() {
  return (
    <footer className="border-t border-line bg-panel">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-12 sm:px-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-display text-4xl font-bold uppercase tracking-wider">
            Style<span className="text-cobalt">.</span>Clothes
          </p>
          <p className="mt-2 max-w-xs text-sm text-mute">Bold streetwear for Men, Women and Kids. Cash on delivery across Pakistan.</p>
        </div>
        <div className="flex flex-col gap-3 md:items-end">
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-fit items-center gap-2 border border-line px-5 py-3 text-sm font-medium transition hover:border-bone"
          >
            <MessageCircle size={18} /> Chat with us on WhatsApp
          </a>
          <p className="text-xs text-mute">&copy; {new Date().getFullYear()} Style Clothes. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
