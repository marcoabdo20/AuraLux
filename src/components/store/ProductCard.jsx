import { ShoppingBag, Heart, Watch, Gem, Star } from 'lucide-react';
import { useCart } from '@/lib/cartStore.jsx';
import { notify } from './Notification';

const iconMap = { clock: Watch, ring: Gem, gem: Gem };

const categoryImages = {
  watches: [
    'https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=400&q=80',
    'https://images.unsplash.com/photo-1612817288484-6f916006741a?w=400&q=80',
    'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&q=80',
    'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80',
  ],
  jewelry: [
    'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400&q=80',
    'https://images.unsplash.com/photo-1601121141461-9d6647bef0a1?w=400&q=80',
    'https://images.unsplash.com/photo-1573408301185-9519f94f8c26?w=400&q=80',
    'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=400&q=80',
  ],
};

export default function ProductCard({ product, index = 0 }) {
  const { addToCart, toggleWishlist, isInWishlist } = useCart();
  const inWishlist = isInWishlist(product.id);

  const imgList = categoryImages[product.category] || categoryImages.watches;
  const imgSrc = imgList[index % imgList.length];

  const handleAddToCart = () => {
    addToCart(product);
    notify(`${product.name} added to cart!`, 'success');
  };

  const handleToggleWishlist = () => {
    toggleWishlist(product);
    notify(
      inWishlist ? `Removed from wishlist` : `${product.name} added to wishlist!`,
      inWishlist ? 'info' : 'success'
    );
  };

  return (
    <div className="group relative bg-[#0d0d0d] border border-white/8 rounded-2xl overflow-hidden hover:border-gold/40 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_24px_60px_rgba(0,0,0,0.6),0_0_0_1px_rgba(212,175,55,0.1)]">

      {/* Image Area */}
      <div className="relative h-52 overflow-hidden bg-zinc-900">
        <img
          src={imgSrc}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-80 group-hover:opacity-100"
        />
        {/* gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d0d] via-transparent to-transparent" />

        {/* Category Badge */}
        <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-sm border border-gold/20 text-gold text-[10px] font-medium tracking-widest uppercase">
          {product.category}
        </div>

        {/* Wishlist Button */}
        <button
          onClick={handleToggleWishlist}
          className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-sm transition-all duration-300
            ${inWishlist
              ? 'bg-gold text-black shadow-[0_0_15px_rgba(212,175,55,0.5)]'
              : 'bg-black/50 text-white/50 hover:text-gold hover:bg-black/70 border border-white/10'
            }`}
        >
          <Heart className={`w-3.5 h-3.5 ${inWishlist ? 'fill-current' : ''}`} />
        </button>
      </div>

      {/* Content */}
      <div className="p-5">
        {/* Rating */}
        <div className="flex items-center gap-1 mb-2">
          {[...Array(5)].map((_, i) => (
            <Star key={i} className="w-3 h-3 fill-gold text-gold" />
          ))}
          <span className="text-white/30 text-xs ml-1">(128)</span>
        </div>

        <h3 className="font-playfair text-lg font-semibold text-white mb-1 group-hover:text-gold/90 transition-colors duration-300">
          {product.name}
        </h3>

        <div className="flex items-center justify-between mb-4">
          <p className="text-2xl font-bold gold-text">${product.price.toLocaleString()}</p>
          <span className="text-white/25 text-xs line-through">${Math.round(product.price * 1.15).toLocaleString()}</span>
        </div>

        <button
          onClick={handleAddToCart}
          className="w-full flex items-center justify-center gap-2 py-3 bg-gradient-to-r from-gold to-gold-light text-black font-bold rounded-xl text-xs tracking-widest uppercase transition-all duration-300 hover:shadow-[0_0_25px_rgba(212,175,55,0.35)] hover:-translate-y-0.5 active:translate-y-0"
        >
          <ShoppingBag className="w-3.5 h-3.5" />
          Add to Cart
        </button>
      </div>
    </div>
  );
}