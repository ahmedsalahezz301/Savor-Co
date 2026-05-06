import { ArrowRight, Star } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function HomeAboutPreview() {
  const { setActivePage } = useApp();

  return (
    <section className="py-20 lg:py-28 bg-white dark:bg-stone-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Images */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="rounded-2xl overflow-hidden h-48 sm:h-56">
                  <img
                    src="https://images.pexels.com/photos/1267320/pexels-photo-1267320.jpeg?auto=compress&cs=tinysrgb&w=400"
                    alt="Kitchen"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="rounded-2xl overflow-hidden h-36 sm:h-44">
                  <img
                    src="https://images.pexels.com/photos/2290070/pexels-photo-2290070.jpeg?auto=compress&cs=tinysrgb&w=400"
                    alt="Dining"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </div>
              <div className="mt-8 space-y-4">
                <div className="rounded-2xl overflow-hidden h-36 sm:h-44">
                  <img
                    src="https://images.pexels.com/photos/2079438/pexels-photo-2079438.jpeg?auto=compress&cs=tinysrgb&w=400"
                    alt="Restaurant"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="rounded-2xl overflow-hidden h-48 sm:h-56">
                  <img
                    src="https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=400"
                    alt="Food"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </div>
            </div>

            {/* Floating badge */}
            <div className="absolute -bottom-4 -right-4 sm:bottom-4 sm:right-4 bg-amber-600 rounded-2xl p-4 shadow-xl shadow-amber-600/30">
              <div className="text-center">
                <div className="flex items-center gap-1 justify-center mb-0.5">
                  <Star size={14} className="text-white fill-white" />
                  <span className="text-white font-bold text-lg">4.9</span>
                </div>
                <span className="text-amber-100 text-xs">15K+ reviews</span>
              </div>
            </div>
          </div>

          {/* Text */}
          <div>
            <span className="text-amber-600 text-sm font-semibold tracking-widest uppercase">Our Story</span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-stone-900 dark:text-white leading-tight">
              A Kitchen Born from Passion, Refined by Time
            </h2>
            <p className="mt-5 text-stone-500 dark:text-stone-400 leading-relaxed">
              Founded in 2008 by Chef Marco Bellini, Savor & Co. began as a dream to bring honest,
              ingredient-forward cooking to the heart of San Francisco. Today, we continue that mission
              — honoring the seasons, our farmers, and our guests.
            </p>
            <p className="mt-4 text-stone-500 dark:text-stone-400 leading-relaxed">
              Every dish is a collaboration between tradition and innovation, between the land and the plate.
              We believe great food brings people together, and we're grateful to be part of so many stories.
            </p>

            <div className="flex flex-wrap gap-8 mt-8 mb-8">
              {[
                { value: '16+', label: 'Years of Excellence' },
                { value: '50+', label: 'Seasonal Dishes' },
                { value: '12', label: 'Awards Won' },
              ].map(({ value, label }) => (
                <div key={label}>
                  <div className="text-3xl font-bold text-amber-600">{value}</div>
                  <div className="text-stone-500 dark:text-stone-400 text-sm mt-0.5">{label}</div>
                </div>
              ))}
            </div>

            <button
              onClick={() => {
                setActivePage('about');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 bg-stone-900 dark:bg-white hover:bg-stone-800 dark:hover:bg-stone-100 text-white dark:text-stone-900 px-7 py-3.5 rounded-xl font-semibold transition-all duration-200 hover:shadow-lg"
            >
              Read Our Full Story
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
