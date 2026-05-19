import { X, User, LogIn, UserPlus } from 'lucide-react';

export default function ProfileModal({ isOpen, onClose }) {
  return (
    <>
      {isOpen && <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm" onClick={onClose} />}
      <div className={`fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0'}`}>
        <div className={`bg-card border border-gold/20 rounded-2xl w-full max-w-sm pointer-events-auto transition-all duration-300 ${isOpen ? 'scale-100' : 'scale-95'}`}>
          <div className="flex items-center justify-between p-6 border-b border-gold/10">
            <div className="flex items-center gap-3">
              <User className="w-5 h-5 text-gold" />
              <h2 className="font-playfair text-xl font-semibold text-white">My Account</h2>
            </div>
            <button onClick={onClose} className="p-2 rounded-full hover:bg-white/5 text-white/50 hover:text-white transition-colors">
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="p-8 text-center">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-gold/30 to-gold/10 border border-gold/30 flex items-center justify-center mx-auto mb-5">
              <User className="w-9 h-9 text-gold" />
            </div>
            <h3 className="font-playfair text-xl text-white mb-1">Welcome, Guest!</h3>
            <p className="text-muted-foreground text-sm mb-8">Sign in to access your account and enjoy exclusive benefits</p>

            <div className="space-y-3">
              <button className="w-full flex items-center justify-center gap-2 py-3 bg-gradient-to-r from-gold to-gold-light text-black font-bold rounded-full text-sm tracking-widest uppercase hover:shadow-[0_0_20px_rgba(212,175,55,0.4)] transition-all duration-300">
                <LogIn className="w-4 h-4" /> Login
              </button>
              <button className="w-full flex items-center justify-center gap-2 py-3 border border-gold/40 text-gold rounded-full text-sm font-medium tracking-wider uppercase hover:bg-gold/10 transition-all duration-300">
                <UserPlus className="w-4 h-4" /> Sign Up
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}