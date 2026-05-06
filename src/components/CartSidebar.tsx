import { useEffect } from 'react';
import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function CartSidebar() {
  const { isCartOpen, setIsCartOpen, cart, removeFromCart, updateQuantity, cartTotal, clearCart } = useApp();

  useEffect(() => {
    if (isCartOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isCartOpen]);

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 z-[70] bg-black/50 backdrop-blur-sm transition-opacity duration-300 ${
          isCartOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setIsCartOpen(false)}
      />

      {/* Sidebar */}
      <div
        className={`fixed top-0 right-0 h-full w-full sm:w-[420px] bg-white dark:bg-stone-950 z-[80] flex flex-col shadow-2xl transition-transform duration-300 ease-out ${
          isCartOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-stone-100 dark:border-stone-800">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-amber-600 rounded-lg flex items-center justify-center">
              <ShoppingBag size={17} className="text-white" />
            </div>
            <div>
              <h2 className="font-bold text-stone-900 dark:text-white text-lg">Your Cart</h2>
              <p className="text-stone-400 text-xs">{cart.length} item{cart.length !== 1 ? 's' : ''}</p>
            </div>
          </div>
          <button
            onClick={() => setIsCartOpen(false)}
            className="w-9 h-9 rounded-xl flex items-center justify-center text-stone-500 hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto">
          {cart.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center px-6">
              <div className="w-20 h-20 bg-stone-100 dark:bg-stone-800 rounded-full flex items-center justify-center mb-4">
                <ShoppingBag size={32} className="text-stone-400" />
              </div>
              <h3 className="font-bold text-stone-700 dark:text-stone-300 text-lg mb-2">Your cart is empty</h3>
              <p className="text-stone-400 text-sm mb-6">Add some delicious items to get started</p>
              <button
                onClick={() => setIsCartOpen(false)}
                className="px-6 py-2.5 bg-amber-600 text-white rounded-xl font-semibold hover:bg-amber-700 transition-colors"
              >
                Browse Menu
              </button>
            </div>
          ) : (
            <div className="p-4 flex flex-col gap-3">
              {cart.map((item) => (
                <div key={item.id} className="flex gap-3 bg-stone-50 dark:bg-stone-900 rounded-2xl p-3">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-16 h-16 rounded-xl object-cover shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="font-semibold text-stone-900 dark:text-white text-sm line-clamp-1">
                        {item.name}
                      </h4>
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="text-stone-400 hover:text-red-500 transition-colors shrink-0"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                    <p className="text-stone-400 text-xs mt-0.5 line-clamp-1">{item.category}</p>
                    <div className="flex items-center justify-between mt-2">
                      <span className="font-bold text-amber-600 text-sm">
                        ${(item.price * item.quantity).toFixed(2)}
                      </span>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => updateQuantity(item.id, -1)}
                          className="w-7 h-7 rounded-lg bg-white dark:bg-stone-800 border border-stone-200 dark:border-stone-700 flex items-center justify-center text-stone-600 dark:text-stone-300 hover:border-amber-500 hover:text-amber-600 transition-colors"
                        >
                          <Minus size={11} />
                        </button>
                        <span className="w-6 text-center font-bold text-stone-900 dark:text-white text-sm">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, 1)}
                          className="w-7 h-7 rounded-lg bg-amber-600 hover:bg-amber-700 flex items-center justify-center text-white transition-colors"
                        >
                          <Plus size={11} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              {cart.length > 1 && (
                <button
                  onClick={clearCart}
                  className="text-xs text-stone-400 hover:text-red-500 transition-colors text-center py-1"
                >
                  Clear all items
                </button>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div className="border-t border-stone-100 dark:border-stone-800 p-6 space-y-4">
            <div className="flex items-center justify-between text-sm text-stone-500 dark:text-stone-400">
              <span>Subtotal</span>
              <span>${cartTotal.toFixed(2)}</span>
            </div>
            <div className="flex items-center justify-between text-sm text-stone-500 dark:text-stone-400">
              <span>Service fee</span>
              <span>$2.00</span>
            </div>
            <div className="h-px bg-stone-100 dark:bg-stone-800" />
            <div className="flex items-center justify-between">
              <span className="font-bold text-stone-900 dark:text-white text-lg">Total</span>
              <span className="font-bold text-amber-600 text-xl">${(cartTotal + 2).toFixed(2)}</span>
            </div>
            <button className="w-full flex items-center justify-center gap-2 bg-amber-600 hover:bg-amber-700 text-white py-4 rounded-2xl font-bold text-base transition-all duration-200 hover:shadow-lg hover:shadow-amber-600/30 active:scale-[0.98]">
              Proceed to Checkout
              <ArrowRight size={18} />
            </button>
          </div>
        )}
      </div>
    </>
  );
}
