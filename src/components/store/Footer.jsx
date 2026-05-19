import { Instagram, Twitter, Facebook, MessageCircle, ArrowUp } from 'lucide-react';

const socials = [
  { icon: Instagram, label: 'Instagram', url: 'https://instagram.com/luxtime' },
  { icon: Twitter, label: 'Twitter', url: 'https://twitter.com/luxtime' },
  { icon: Facebook, label: 'Facebook', url: 'https://facebook.com/luxtime' },
  { icon: MessageCircle, label: 'WhatsApp', url: 'https://wa.me/1234567890' },
];

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="relative border-t border-gold/10 bg-black/80">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-16">
        <div className="grid md:grid-cols-3 gap-10 mb-12">
          <div>
            <span className="font-playfair text-3xl font-bold gold-text">LuxTime</span>
            <p className="text-white/40 text-sm leading-relaxed mt-4">
              Crafting moments of luxury since 2024. Every piece tells a story of excellence and timeless elegance.
            </p>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-5 tracking-widest text-sm uppercase">Navigation</h4>
            <div className="space-y-2">
              {['Home', 'Watches', 'Jewelry', 'About', 'Contact'].map(link => (
                <button key={link}
                  onClick={() => document.getElementById(link.toLowerCase())?.scrollIntoView({ behavior: 'smooth' })}
                  className="block text-white/40 hover:text-gold text-sm transition-colors duration-300"
                >
                  {link}
                </button>
              ))}
            </div>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-5 tracking-widest text-sm uppercase">Follow Us</h4>
            <div className="flex gap-3">
              {socials.map(({ icon: Icon, label, url }) => (
                <a key={label} href={url} target="_blank" rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full border border-gold/20 flex items-center justify-center text-gold/60 hover:text-gold hover:border-gold hover:bg-gold/10 transition-all duration-300"
                  title={label}
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-gold/10 gap-4">
          <p className="text-white/30 text-sm">© 2024 LuxTime. All rights reserved.</p>
          <button onClick={scrollToTop}
            className="flex items-center gap-2 px-5 py-2.5 border border-gold/30 text-gold/60 hover:text-gold hover:border-gold rounded-full text-xs tracking-widest uppercase transition-all duration-300"
          >
            <ArrowUp className="w-3 h-3" /> Back to Top
          </button>
        </div>
      </div>
    </footer>
  );
}