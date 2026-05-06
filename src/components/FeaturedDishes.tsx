import { ArrowRight, Star, Heart, ShoppingBag } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { featuredItems } from '../data/menuData';

export default function FeaturedDishes() {
  const { setActivePage, setSelectedItem, addToCart, favorites, toggleFavorite } = useApp();

  return (
    <section className="py-20 lg:py-28 bg-stone-50 dark:bg-stone-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <span className="text-amber-600 text-sm font-semibold tracking-widest uppercase">
              Hand Picked
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-stone-900 dark:text-white">
              Featured Dishes
            </h2>
            <p className="mt-3 text-stone-500 dark:text-stone-400 max-w-md">
              Our chef's personal recommendations — crafted with the finest seasonal ingredients.
            </p>
          </div>
          <button
            onClick={() => {
              setActivePage('menu');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-2 text-amber-600 hover:text-amber-700 font-semibold text-sm transition-colors shrink-0"
          >
            View Full Menu <ArrowRight size={16} />
          </button>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {featuredItems.map((item) => (
            <div
              key={item.id}
              className="group bg-white dark:bg-stone-900 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl dark:hover:shadow-stone-900 transition-all duration-300 hover:-translate-y-1 cursor-pointer"
              onClick={() => setSelectedItem(item)}
            >
              {/* Image */}
              <div className="relative h-52 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                {item.badge && (
                  <span className="absolute top-3 left-3 bg-amber-600 text-white text-xs font-semibold px-2.5 py-1 rounded-full">
                    {item.badge}
                  </span>
                )}
                <button
                  onClick={(e) => { e.stopPropagation(); toggleFavorite(item.id); }}
                  className={`absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200 ${
                    favorites.includes(item.id)
                      ? 'bg-red-500 text-white'
                      : 'bg-white/80 text-stone-500 hover:bg-white hover:text-red-500'
                  }`}
                >
                  <Heart size={14} fill={favorites.includes(item.id) ? 'currentColor' : 'none'} />
                </button>
              </div>

              {/* Content */}
              <div className="p-4">
                <div className="flex items-center gap-1 mb-2">
                  <Star size={12} className="text-amber-500 fill-amber-500" />
                  <span className="text-stone-700 dark:text-stone-200 text-xs font-semibold">{item.rating}</span>
                  <span className="text-stone-400 text-xs">({item.reviewCount})</span>
                </div>
                <h3 className="font-bold text-stone-900 dark:text-white text-base mb-1 group-hover:text-amber-600 transition-colors line-clamp-1">
                  {item.name}
                </h3>
                <p className="text-stone-500 dark:text-stone-400 text-xs leading-relaxed line-clamp-2 mb-4">
                  {item.description}
                </p>
                <div className="flex items-center justify-between">
                  <span className="font-bold text-amber-600 text-lg">${item.price.toFixed(2)}</span>
                  <button
                    onClick={(e) => { e.stopPropagation(); addToCart(item); }}
                    className="flex items-center gap-1.5 bg-amber-600 hover:bg-amber-700 text-white text-xs font-semibold px-3 py-2 rounded-lg transition-all duration-200 hover:shadow-md hover:shadow-amber-600/30"
                  >
                    <ShoppingBag size={13} />
                    Add
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
