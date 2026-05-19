import { useState, useEffect } from 'react';
import { ShoppingBag, Heart, Search, User, Menu, X, Watch, Gem, Home, Phone, Info } from 'lucide-react';
import { useCart } from '@/lib/cartStore.jsx';

const NAV_LINKS = [
  { label: 'Home', id: 'hero', icon: Home, category: null },
  { label: 'Watches', id: 'featured', icon: Watch, category: 'watches' },
  { label: 'Jewelry', id: 'featured', icon: Gem, category: 'jewelry' },
  { label: 'About', id: 'categories', icon: Info, category: null },
  { label: 'Contact', id: 'contact', icon: Phone, category: null },
];

export default function Header({ onCartOpen, onWishlistOpen, onSearchOpen, onProfileOpen, onCategorySelect, activeCategory }) {
  const { cartCount, wishlist } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (link) => {
    if (link.category) {
      onCategorySelect(link.category);
    } else {
      document.getElementById(link.id)?.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileOpen(false);
  };

  const isActive = (link) => {
    if (link.category) return activeCategory === link.category;
    return false;
  };

  return (
    <>
      <header className={`fixed top-0 w-full z-50 transition-all duration-500 ${scrolled ? 'bg-black/95 backdrop-blur-2xl shadow-[0_4px_30px_rgba(0,0,0,0.5)] border-b border-gold/15' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-4 flex items-center justify-between">

          {/* Logo */}
          <div onClick={() => document.getElementById('hero')?.scrollIntoView({ behavior: 'smooth' })} className="cursor-pointer flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-gold to-gold-light flex items-center justify-center shadow-[0_0_15px_rgba(212,175,55,0.4)]">
              <Watch className="w-4 h-4 text-black" />
            </div>
            <span className="font-playfair text-2xl font-bold gold-text">LuxTime</span>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map(link => (
              <button
                key={link.label}
                onClick={() => handleNavClick(link)}
                className={`relative px-4 py-2 rounded-full text-sm font-medium tracking-wide transition-all duration-300 group
                  ${isActive(link)
                    ? 'bg-gold/15 text-gold'
                    : 'text-white/70 hover:text-white hover:bg-white/5'
                  }`}
              >
                {link.label}
                {isActive(link) && (
                  <span className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-gold" />
                )}
              </button>
            ))}
          </nav>

          {/* Action Icons */}
          <div className="flex items-center gap-1">
            {[
              { icon: Search, action: onSearchOpen, count: 0, label: 'Search' },
              { icon: Heart, action: onWishlistOpen, count: wishlist.length, label: 'Wishlist' },
              { icon: ShoppingBag, action: onCartOpen, count: cartCount, label: 'Cart' },
              { icon: User, action: onProfileOpen, count: 0, label: 'Profile' },
            ].map(({ icon: Icon, action, count, label }) => (
              <button
                key={label}
                onClick={action}
                title={label}
                className="relative p-2.5 text-white/60 hover:text-gold hover:bg-gold/10 rounded-full transition-all duration-300"
              >
                <Icon className="w-5 h-5" />
                {count > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 bg-gradient-to-r from-gold to-gold-light text-black text-[10px] font-bold rounded-full flex items-center justify-center">
                    {count > 9 ? '9+' : count}
                  </span>
                )}
              </button>
            ))}

            {/* Mobile Toggle */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden p-2.5 text-white/60 hover:text-gold hover:bg-gold/10 rounded-full transition-all duration-300"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <div className={`fixed inset-y-0 right-0 w-80 z-50 transform transition-transform duration-400 ease-in-out md:hidden
        bg-[#080808] border-l border-gold/15 shadow-[-20px_0_60px_rgba(0,0,0,0.8)]
        ${mobileOpen ? 'translate-x-0' : 'translate-x-full'}`}
      >
        <div className="flex flex-col h-full">
          <div className="flex items-center justify-between px-6 pt-6 pb-4 border-b border-gold/10">
            <span className="font-playfair text-xl font-bold gold-text">Menu</span>
            <button onClick={() => setMobileOpen(false)} className="p-2 text-white/40 hover:text-gold rounded-full transition-colors">
              <X className="w-5 h-5" />
            </button>
          </div>

          <nav className="flex-1 px-4 py-6 space-y-1">
            {NAV_LINKS.map(link => {
              const Icon = link.icon;
              const active = isActive(link);
              return (
                <button
                  key={link.label}
                  onClick={() => handleNavClick(link)}
                  className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-xl text-left transition-all duration-300
                    ${active ? 'bg-gold/15 text-gold' : 'text-white/60 hover:text-white hover:bg-white/5'}`}
                >
                  <Icon className={`w-4 h-4 ${active ? 'text-gold' : ''}`} />
                  <span className="font-medium tracking-wide">{link.label}</span>
                  {active && <span className="ml-auto w-1.5 h-1.5 rounded-full bg-gold" />}
                </button>
              );
            })}
          </nav>

          <div className="px-6 py-6 border-t border-gold/10">
            <p className="text-white/20 text-xs text-center tracking-widest uppercase">© 2024 LuxTime</p>
          </div>
        </div>
      </div>

      {mobileOpen && (
        <div className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm md:hidden" onClick={() => setMobileOpen(false)} />
      )}
    </>
  );
}