import { useEffect } from 'react';
import { X, Star, ShoppingBag, Heart, Plus, Minus } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function ItemModal() {
  const { selectedItem, setSelectedItem, addToCart, cart, updateQuantity, favorites, toggleFavorite } = useApp();

  const cartItem = cart.find((c) => c.id === selectedItem?.id);

  useEffect(() => {
    if (selectedItem) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [selectedItem]);

  if (!selectedItem) return null;

  const isFav = favorites.includes(selectedItem.id);

  return (
    <div
      className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center p-0 sm:p-4"
      onClick={() => setSelectedItem(null)}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />

      {/* Modal */}
      <div
        className="relative z-10 w-full sm:max-w-2xl bg-white dark:bg-stone-900 rounded-t-3xl sm:rounded-3xl overflow-hidden shadow-2xl max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Image */}
        <div className="relative h-64 sm:h-72 shrink-0">
          <img
            src={selectedItem.image}
            alt={selectedItem.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
          <button
            onClick={() => setSelectedItem(null)}
            className="absolute top-4 right-4 w-9 h-9 bg-black/30 hover:bg-black/50 backdrop-blur-sm rounded-full flex items-center justify-center text-white transition-colors"
          >
            <X size={18} />
          </button>
          <button
            onClick={() => toggleFavorite(selectedItem.id)}
            className={`absolute top-4 left-4 w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200 ${
              isFav ? 'bg-red-500 text-white' : 'bg-black/30 backdrop-blur-sm text-white hover:bg-red-500'
            }`}
          >
            <Heart size={16} fill={isFav ? 'currentColor' : 'none'} />
          </button>
          {selectedItem.badge && (
            <span className="absolute bottom-4 left-4 bg-amber-600 text-white text-xs font-bold px-3 py-1.5 rounded-full">
              {selectedItem.badge}
            </span>
          )}
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4 mb-3">
            <h2 className="text-2xl sm:text-3xl font-bold text-stone-900 dark:text-white leading-tight">
              {selectedItem.name}
            </h2>
            <span className="shrink-0 text-2xl font-bold text-amber-600">${selectedItem.price.toFixed(2)}</span>
          </div>

          <div className="flex items-center gap-3 mb-5">
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  size={14}
                  className={star <= Math.round(selectedItem.rating) ? 'text-amber-500 fill-amber-500' : 'text-stone-300'}
                />
              ))}
            </div>
            <span className="text-stone-700 dark:text-stone-200 text-sm font-semibold">{selectedItem.rating}</span>
            <span className="text-stone-400 text-sm">({selectedItem.reviewCount} reviews)</span>
            <span className="ml-auto text-xs font-medium bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-300 px-3 py-1 rounded-full">
              {selectedItem.category}
            </span>
          </div>

          <p className="text-stone-600 dark:text-stone-400 leading-relaxed mb-8">
            {selectedItem.description}
          </p>

          {/* Cart control */}
          {cartItem ? (
            <div className="flex items-center justify-between p-4 bg-amber-50 dark:bg-amber-900/20 rounded-2xl border border-amber-200 dark:border-amber-800">
              <span className="text-stone-700 dark:text-stone-300 font-medium">In your cart</span>
              <div className="flex items-center gap-4">
                <button
                  onClick={() => updateQuantity(selectedItem.id, -1)}
                  className="w-9 h-9 rounded-full bg-white dark:bg-stone-800 border border-stone-200 dark:border-stone-700 flex items-center justify-center text-stone-700 dark:text-stone-300 hover:border-amber-500 hover:text-amber-600 transition-colors"
                >
                  <Minus size={14} />
                </button>
                <span className="font-bold text-stone-900 dark:text-white text-lg w-6 text-center">
                  {cartItem.quantity}
                </span>
                <button
                  onClick={() => updateQuantity(selectedItem.id, 1)}
                  className="w-9 h-9 rounded-full bg-amber-600 hover:bg-amber-700 flex items-center justify-center text-white transition-colors"
                >
                  <Plus size={14} />
                </button>
              </div>
            </div>
          ) : (
            <button
              onClick={() => addToCart(selectedItem)}
              className="w-full flex items-center justify-center gap-2 bg-amber-600 hover:bg-amber-700 text-white py-4 rounded-2xl font-bold text-base transition-all duration-200 hover:shadow-lg hover:shadow-amber-600/30 active:scale-[0.98]"
            >
              <ShoppingBag size={18} />
              Add to Cart — ${selectedItem.price.toFixed(2)}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
