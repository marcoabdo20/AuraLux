import { useEffect, useState } from 'react';
import ProductCard from './ProductCard';
import { Watch, Gem, LayoutGrid } from 'lucide-react';

const ALL_PRODUCTS = [
  { id: 1, name: 'Rolex Daytona', price: 45000, category: 'watches', icon: 'clock' },
  { id: 2, name: 'Omega Speedmaster', price: 28000, category: 'watches', icon: 'clock' },
  { id: 3, name: 'Breitling Navitimer', price: 35000, category: 'watches', icon: 'clock' },
  { id: 4, name: 'TAG Heuer Carrera', price: 22000, category: 'watches', icon: 'clock' },
  { id: 5, name: 'Classic Diamond Ring', price: 15000, category: 'jewelry', icon: 'ring' },
  { id: 6, name: 'Natural Pearl Necklace', price: 8500, category: 'jewelry', icon: 'gem' },
  { id: 7, name: '18k Gold Bracelet', price: 12000, category: 'jewelry', icon: 'gem' },
  { id: 8, name: 'Diamond Earrings', price: 18500, category: 'jewelry', icon: 'gem' },
];

export { ALL_PRODUCTS };

const TABS = [
  { value: 'all', label: 'All', icon: LayoutGrid },
  { value: 'watches', label: 'Watches', icon: Watch },
  { value: 'jewelry', label: 'Jewelry', icon: Gem },
];

export default function ProductsSection({ activeCategory, onCategoryChange }) {
  const [filter, setFilter] = useState(activeCategory || 'all');

  useEffect(() => {
    if (activeCategory) setFilter(activeCategory);
  }, [activeCategory]);

  const handleFilter = (val) => {
    setFilter(val);
    if (onCategoryChange) onCategoryChange(val);
  };

  const displayed = filter === 'all' ? ALL_PRODUCTS : ALL_PRODUCTS.filter(p => p.category === filter);

  return (
    <section id="featured" className="py-28 px-4 md:px-8 relative">
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at 50% 0%, rgba(212,175,55,0.04) 0%, transparent 60%)' }}
      />

      <div className="max-w-7xl mx-auto relative">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-gold/70 text-xs tracking-[0.4em] uppercase mb-3 font-medium">Curated Selection</p>
          <h2 className="font-playfair text-4xl md:text-5xl font-bold text-white">Featured Products</h2>
          <div className="mt-5 mx-auto w-20 h-px bg-gradient-to-r from-transparent via-gold to-transparent" />
        </div>

        {/* Filter Tabs */}
        <div className="flex justify-center mb-12">
          <div className="flex items-center gap-1 p-1 rounded-2xl bg-white/3 border border-white/8 backdrop-blur-sm">
            {TABS.map(({ value, label, icon: Icon }) => (
              <button
                key={value}
                onClick={() => handleFilter(value)}
                className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-medium tracking-wide transition-all duration-300
                  ${filter === value
                    ? 'bg-gradient-to-r from-gold to-gold-light text-black shadow-[0_0_20px_rgba(212,175,55,0.3)]'
                    : 'text-white/50 hover:text-white hover:bg-white/5'
                  }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {displayed.map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} />
          ))}
        </div>

        {/* Count */}
        <p className="text-center text-white/25 text-sm mt-10 tracking-wide">
          Showing {displayed.length} of {ALL_PRODUCTS.length} products
        </p>
      </div>
    </section>
  );
}