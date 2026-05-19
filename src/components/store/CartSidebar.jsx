import { X, Minus, Plus, Trash2, ShoppingBag } from 'lucide-react';
import { useCart } from '@/lib/cartStore.jsx';
import { notify } from './Notification';

export default function CartSidebar({ isOpen, onClose }) {
  const { cart, cartTotal, updateQuantity, removeFromCart } = useCart();

  const handleRemove = (item) => {
    removeFromCart(item.id);
    notify(`${item.name} removed from cart`, 'info');
  };

  return (
    <>
      {/* Overlay */}
      {isOpen && <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm" onClick={onClose} />}

      {/* Sidebar */}
      <div className={`fixed right-0 top-0 h-full w-full sm:w-96 z-50 bg-card border-l border-gold/20 transform transition-transform duration-400 ease-in-out flex flex-col ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gold/10">
          <div className="flex items-center gap-3">
            <ShoppingBag className="w-5 h-5 text-gold" />
            <h2 className="font-playfair text-xl font-semibold text-white">Shopping Cart</h2>
          </div>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-white/5 text-white/50 hover:text-white transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {cart.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <ShoppingBag className="w-16 h-16 text-gold/20 mb-4" />
              <p className="text-muted-foreground text-lg">Your cart is empty</p>
              <p className="text-muted-foreground/50 text-sm mt-1">Discover our luxury collection</p>
            </div>
          ) : (
            cart.map(item => (
              <div key={item.id} className="flex items-center gap-4 p-4 bg-secondary rounded-xl border border-gold/10">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-gold to-gold-light flex items-center justify-center shrink-0">
                  <span className="text-black text-lg">✦</span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-white font-medium text-sm truncate">{item.name}</p>
                  <p className="text-gold text-sm font-bold">${item.price.toLocaleString()}</p>
                </div>
                <div className="flex items-center gap-1">
                  <button onClick={() => updateQuantity(item.id, -1)} className="w-7 h-7 rounded-full border border-gold/30 text-gold hover:bg-gold/10 flex items-center justify-center transition-colors">
                    <Minus className="w-3 h-3" />
                  </button>
                  <span className="w-8 text-center text-white text-sm font-medium">{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.id, 1)} className="w-7 h-7 rounded-full border border-gold/30 text-gold hover:bg-gold/10 flex items-center justify-center transition-colors">
                    <Plus className="w-3 h-3" />
                  </button>
                </div>
                <button onClick={() => handleRemove(item)} className="p-1.5 text-white/30 hover:text-red-400 transition-colors">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div className="p-6 border-t border-gold/10">
            <div className="flex justify-between items-center mb-5">
              <span className="text-white/60">Total</span>
              <span className="font-playfair text-2xl font-bold gold-text">${cartTotal.toLocaleString()}</span>
            </div>
            <button
              onClick={() => notify('Checkout feature coming soon!', 'info')}
              className="w-full py-4 bg-gradient-to-r from-gold to-gold-light text-black font-bold rounded-full tracking-widest uppercase hover:shadow-[0_0_30px_rgba(212,175,55,0.4)] transition-all duration-300"
            >
              Checkout
            </button>
          </div>
        )}
      </div>
    </>
  );
}