import { Watch, Gem } from 'lucide-react';

const categories = [
  {
    id: 'watches',
    icon: Watch,
    title: 'Luxury Watches',
    description: 'Premium collection of the finest Swiss and German timepieces from world-renowned brands',
    image: 'https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=600&q=80',
  },
  {
    id: 'jewelry',
    icon: Gem,
    title: 'Fine Jewelry',
    description: 'Exquisite selection of rings, necklaces, and bracelets crafted from gold and diamonds',
    image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600&q=80',
  }
];

export default function CategoriesSection({ onCategorySelect }) {
  return (
    <section id="categories" className="py-28 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <p className="text-gold text-sm tracking-[0.3em] uppercase mb-3">Collections</p>
          <h2 className="font-playfair text-4xl md:text-5xl font-bold text-white">Our Exclusive Collections</h2>
          <div className="mt-4 mx-auto w-24 h-px bg-gradient-to-r from-transparent via-gold to-transparent" />
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {categories.map((cat) => {
            const Icon = cat.icon;
            return (
              <div key={cat.id}
                onClick={() => onCategorySelect(cat.id)}
                className="group relative overflow-hidden rounded-2xl border border-gold/20 cursor-pointer hover:border-gold/50 transition-all duration-500"
              >
                {/* Background image */}
                <div className="absolute inset-0">
                  <img src={cat.image} alt={cat.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/20" />
                </div>

                {/* Content */}
                <div className="relative p-10 min-h-[340px] flex flex-col justify-end">
                  <div className="mb-4 inline-flex p-3 rounded-xl bg-gold/20 border border-gold/30 w-fit">
                    <Icon className="w-7 h-7 text-gold animate-float" />
                  </div>
                  <h3 className="font-playfair text-3xl font-bold text-white mb-3">{cat.title}</h3>
                  <p className="text-white/60 leading-relaxed mb-6 max-w-sm">{cat.description}</p>
                  <button className="w-fit flex items-center gap-2 px-8 py-3 border border-gold text-gold rounded-full text-sm font-medium tracking-wider uppercase hover:bg-gold hover:text-black transition-all duration-300">
                    Shop Now
                    <span className="transform group-hover:translate-x-1 transition-transform">→</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}