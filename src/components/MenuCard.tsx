import { Star, Heart, ShoppingBag } from 'lucide-react';
import { MenuItem } from '../types';
import { useApp } from '../context/AppContext';

interface Props {
  item: MenuItem;
}

export default function MenuCard({ item }: Props) {
  const { setSelectedItem, addToCart, favorites, toggleFavorite } = useApp();

  return (
    <div
      className="group bg-white dark:bg-stone-900 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl dark:hover:shadow-stone-900/50 transition-all duration-300 hover:-translate-y-1 cursor-pointer flex flex-col"
      onClick={() => setSelectedItem(item)}
    >
      {/* Image */}
      <div className="relative h-48 overflow-hidden shrink-0">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
        {item.badge && (
          <span className="absolute top-3 left-3 bg-amber-600 text-white text-xs font-semibold px-2.5 py-1 rounded-full shadow-sm">
            {item.badge}
          </span>
        )}
        <button
          onClick={(e) => { e.stopPropagation(); toggleFavorite(item.id); }}
          className={`absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200 shadow-sm ${
            favorites.includes(item.id)
              ? 'bg-red-500 text-white scale-110'
              : 'bg-white/85 backdrop-blur-sm text-stone-500 hover:bg-white hover:text-red-500 hover:scale-110'
          }`}
        >
          <Heart size={13} fill={favorites.includes(item.id) ? 'currentColor' : 'none'} />
        </button>
        <div className="absolute bottom-3 left-3 flex items-center gap-1 bg-black/40 backdrop-blur-sm rounded-full px-2 py-0.5">
          <Star size={11} className="text-amber-400 fill-amber-400" />
          <span className="text-white text-xs font-medium">{item.rating}</span>
          <span className="text-white/60 text-xs">({item.reviewCount})</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-1">
        <h3 className="font-bold text-stone-900 dark:text-white text-base mb-1.5 group-hover:text-amber-600 transition-colors line-clamp-1">
          {item.name}
        </h3>
        <p className="text-stone-500 dark:text-stone-400 text-xs leading-relaxed line-clamp-2 flex-1 mb-4">
          {item.description}
        </p>
        <div className="flex items-center justify-between mt-auto">
          <span className="font-bold text-amber-600 text-xl">${item.price.toFixed(2)}</span>
          <button
            onClick={(e) => { e.stopPropagation(); addToCart(item); }}
            className="flex items-center gap-1.5 bg-amber-600 hover:bg-amber-700 text-white text-xs font-semibold px-3.5 py-2.5 rounded-xl transition-all duration-200 hover:shadow-lg hover:shadow-amber-600/30 active:scale-95"
          >
            <ShoppingBag size={13} />
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
