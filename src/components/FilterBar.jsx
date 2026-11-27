import { Search, X } from 'lucide-react';

export const CATEGORIES = ['All', 'Men', 'Women', 'Kids'];

export default function FilterBar({
  category, setCategory, search, setSearch, sort, setSort,
  minPrice, setMinPrice, maxPrice, setMaxPrice, onClear, hasFilters,
}) {
  const field =
    'w-full border border-line bg-panel px-3 py-3 text-sm text-bone placeholder:text-mute focus:border-cobalt focus:outline-none';

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Categories">
        {CATEGORIES.map((c) => (
          <button
            key={c}
            role="tab"
            aria-selected={category === c}
            onClick={() => setCategory(c)}
            className={`px-6 py-2.5 font-display text-base font-semibold uppercase tracking-wider transition ${
              category === c ? 'bg-bone text-ink' : 'border border-line text-mute hover:border-bone hover:text-bone'
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="grid gap-3 md:grid-cols-[1fr_auto_auto] ">
        <label className="relative block">
          <span className="sr-only">Search products</span>
          <Search size={18} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-mute" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by product name or ID"
            className={`${field} pl-10`}
          />
        </label>

        <div className="flex items-center gap-2">
          <input
            type="number" min="0" inputMode="numeric" value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)} placeholder="Min Rs." aria-label="Minimum price"
            className={`${field} md:w-28`}
          />
          <span className="text-mute">to</span>
          <input
            type="number" min="0" inputMode="numeric" value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)} placeholder="Max Rs." aria-label="Maximum price"
            className={`${field} md:w-28`}
          />
        </div>

        <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort products" className={`${field} md:w-52`}>
          <option value="featured">Featured</option>
          <option value="low">Price: Low to High</option>
          <option value="high">Price: High to Low</option>
        </select>
      </div>

      {hasFilters && (
        <button onClick={onClear} className="flex items-center gap-1 text-sm text-mute underline-offset-4 transition hover:text-bone hover:underline">
          <X size={14} /> Clear search and filters
        </button>
      )}
    </div>
  );
}
