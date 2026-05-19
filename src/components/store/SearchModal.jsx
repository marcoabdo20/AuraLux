import { useEffect, useRef, useState } from 'react';
import { X, Search } from 'lucide-react';
import { ALL_PRODUCTS } from './ProductsSection';
import { useCart } from '@/lib/cartStore.jsx';
import { notify } from './Notification';

export default function SearchModal({ isOpen, onClose }) {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);
  const { addToCart } = useCart();

  useEffect(() => {
    if (isOpen) setTimeout(() => inputRef.current?.focus(), 100);
    else setQuery('');
  }, [isOpen]);

  const results = query.trim().length > 0
    ? ALL_PRODUCTS.filter(p => p.name.toLowerCase().includes(query.toLowerCase()))
    : [];

  return (
    <>
      {isOpen && <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md" onClick={onClose} />}
      <div className={`fixed inset-x-0 top-0 z-50 transition-all duration-400 ${isOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-full pointer-events-none'}`}>
        <div className="max-w-2xl mx-auto mt-24 mx-4 bg-card border border-gold/20 rounded-2xl overflow-hidden shadow-2xl">
          <div className="flex items-center gap-4 p-5 border-b border-gold/10">
            <Search className="w-5 h-5 text-gold shrink-0" />
            <input ref={inputRef} value={query} onChange={e => setQuery(e.target.value)}
              placeholder="Search for watches, jewelry..."
              className="flex-1 bg-transparent text-white placeholder:text-white/30 text-lg outline-none"
            />
            <button onClick={onClose} className="p-1.5 text-white/40 hover:text-white transition-colors">
              <X className="w-5 h-5" />
            </button>
          </div>

          {results.length > 0 && (
            <div className="p-4 max-h-80 overflow-y-auto">
              {results.map(p => (
                <div key={p.id} className="flex items-center justify-between p-4 hover:bg-white/5 rounded-xl transition-colors group">
                  <div>
                    <p className="text-white font-medium">{p.name}</p>
                    <p className="text-gold text-sm">${p.price.toLocaleString()} · {p.category}</p>
                  </div>
                  <button onClick={() => { addToCart(p); notify(`${p.name} added to cart!`, 'success'); onClose(); }}
                    className="px-4 py-2 bg-gold/10 text-gold border border-gold/20 rounded-full text-xs font-medium opacity-0 group-hover:opacity-100 hover:bg-gold hover:text-black transition-all duration-300"
                  >
                    Add to Cart
                  </button>
                </div>
              ))}
            </div>
          )}

          {query.trim().length > 0 && results.length === 0 && (
            <div className="p-8 text-center text-muted-foreground">No products found for "{query}"</div>
          )}
        </div>
      </div>
    </>
  );
}