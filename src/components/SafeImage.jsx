import { useState, useEffect } from 'react';
import { placeholderImage } from '../utils.js';

// Shows the product image; falls back to a placeholder if the link is empty or broken.
export default function SafeImage({ src, name, className = '' }) {
  const fallback = placeholderImage(name);
  const [url, setUrl] = useState(src || fallback);

  useEffect(() => {
    setUrl(src || fallback);
  }, [src, fallback]);

  return (
    <img
      src={url}
      alt={name}
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => url !== fallback && setUrl(fallback)}
      className={className}
    />
  );
}
