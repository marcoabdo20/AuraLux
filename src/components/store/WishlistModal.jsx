import { X, Heart, ShoppingBag } from 'lucide-react';
import { useCart } from '@/lib/cartStore.jsx';
import { notify } from './Notification';

export default function WishlistModal({ isOpen, onClose }) {
  const { wishlist, toggleWishlist, addToCart } = useCart();

  const moveToCart = (product) => {
    addToCart(product);
    toggleWishlist(product);
    notify(`${product.name} moved to cart!`, 'success');
  };

  return (
    <>
      {isOpen && <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm" onClick={onClose} />}
      <div className={`fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0'}`}>
        <div className={`bg-card border border-gold/20 rounded-2xl w-full max-w-lg pointer-events-auto transition-all duration-300 ${isOpen ? 'scale-100' : 'scale-95'}`}>
          <div className="flex items-center justify-between p-6 border-b border-gold/10">
            <div className="flex items-center gap-3">
              <Heart className="w-5 h-5 text-gold fill-gold" />
              <h2 className="font-playfair text-xl font-semibold text-white">My Wishlist</h2>
            </div>
            <button onClick={onClose} className="p-2 rounded-full hover:bg-white/5 text-white/50 hover:text-white transition-colors">
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="p-6 max-h-[60vh] overflow-y-auto">
            {wishlist.length === 0 ? (
              <div className="text-center py-10">
                <Heart className="w-14 h-14 text-gold/20 mx-auto mb-4" />
                <p className="text-muted-foreground">Your wishlist is empty</p>
              </div>
            ) : (
              <div className="space-y-3">
                {wishlist.map(item => (
                  <div key={item.id} className="flex items-center gap-4 p-4 bg-secondary rounded-xl border border-gold/10">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gold to-gold-light flex items-center justify-center">
                      <span className="text-black text-sm">✦</span>
                    </div>
                    <div className="flex-1">
                      <p className="text-white font-medium text-sm">{item.name}</p>
                      <p className="text-gold text-sm">${item.price.toLocaleString()}</p>
                    </div>
                    <button onClick={() => moveToCart(item)}
                      className="flex items-center gap-2 px-4 py-2 bg-gold/20 text-gold border border-gold/30 rounded-full text-xs font-medium hover:bg-gold hover:text-black transition-all duration-300"
                    >
                      <ShoppingBag className="w-3 h-3" /> Add to Cart
                    </button>
                    <button onClick={() => { toggleWishlist(item); notify(`${item.name} removed`, 'info'); }}
                      className="p-1.5 text-white/30 hover:text-red-400 transition-colors"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}