import { ArrowRight, Shield, Award, Truck } from 'lucide-react';

const BADGES = [
  { icon: Shield, label: 'Authenticity Guaranteed' },
  { icon: Award, label: 'Premium Quality' },
  { icon: Truck, label: 'Free Global Shipping' },
];

export default function HeroSection({ onExplore }) {
  return (
    <section id="hero" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
      {/* Background layers */}
      <div className="absolute inset-0 bg-[#050505]" />
      <div className="absolute inset-0"
        style={{ background: 'radial-gradient(ellipse 80% 60% at 65% 50%, rgba(212,175,55,0.08) 0%, transparent 65%)' }}
      />
      {/* Grid texture */}
      <div className="absolute inset-0 opacity-[0.03]"
        style={{ backgroundImage: 'linear-gradient(rgba(212,175,55,1) 1px, transparent 1px), linear-gradient(90deg, rgba(212,175,55,1) 1px, transparent 1px)', backgroundSize: '60px 60px' }}
      />

      {/* Decorative rings */}
      <div className="absolute right-[5%] top-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full border border-gold/5 animate-pulse hidden lg:block" />
      <div className="absolute right-[10%] top-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full border border-gold/8 hidden lg:block" />
      <div className="absolute right-[18%] top-1/2 -translate-y-1/2 w-[200px] h-[200px] rounded-full border border-gold/12 hidden lg:block" />

      <div className="relative max-w-7xl mx-auto px-4 md:px-8 w-full flex flex-col md:flex-row items-center justify-between gap-16">

        {/* Left Content */}
        <div className="flex-1 text-center md:text-left">
          {/* Tag */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gold/10 border border-gold/20 mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse" />
            <span className="text-gold text-xs font-medium tracking-[0.2em] uppercase">Exclusive Collection 2024</span>
          </div>

          <h1 className="font-playfair text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] mb-6">
            <span className="gold-text">World of</span>
            <br />
            <span className="text-white">Luxury &</span>
            <br />
            <span className="text-white/80">Elegance</span>
          </h1>

          <p className="text-white/45 text-lg leading-relaxed mb-10 max-w-md">
            Discover our exclusive collection of premium watches and rare jewelry crafted for the most discerning tastes.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 justify-center md:justify-start mb-14">
            <button
              onClick={onExplore}
              className="group flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-gold to-gold-light text-black font-bold rounded-xl text-sm tracking-wider uppercase hover:shadow-[0_0_40px_rgba(212,175,55,0.4)] transition-all duration-300 hover:-translate-y-0.5"
            >
              Explore Collection
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={() => document.getElementById('categories')?.scrollIntoView({ behavior: 'smooth' })}
              className="flex items-center justify-center gap-2 px-8 py-4 border border-white/12 text-white/60 font-medium rounded-xl text-sm tracking-wider uppercase hover:border-gold/40 hover:text-gold hover:bg-gold/5 transition-all duration-300"
            >
              Our Story
            </button>
          </div>

          {/* Trust Badges */}
          <div className="flex flex-wrap gap-4 justify-center md:justify-start">
            {BADGES.map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-2 text-white/30 text-xs">
                <Icon className="w-3.5 h-3.5 text-gold/50" />
                <span>{label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right — Watch Image */}
        <div className="flex-1 flex justify-center items-center">
          <div className="relative">
            {/* Glow blobs */}
            <div className="absolute inset-0 rounded-full bg-gold/10 blur-[80px] scale-125" />
            <div className="absolute inset-0 rounded-full bg-gold/5 blur-[40px] scale-110" />

            <div className="relative w-64 h-64 md:w-80 md:h-80 lg:w-[420px] lg:h-[420px] animate-float">
              <img
                src="https://raw.githubusercontent.com/marcoabdo20/E-Commerce-Project/main/images/Hero-img.png"
                alt="Luxury Watch"
                className="w-full h-full object-contain drop-shadow-[0_30px_80px_rgba(212,175,55,0.25)]"
                onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&q=80'; }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="text-white/20 text-[10px] tracking-[0.3em] uppercase">Scroll</span>
        <div className="w-px h-10 bg-gradient-to-b from-gold/40 to-transparent animate-pulse" />
      </div>
    </section>
  );
}