import { ArrowRight, Star, Users, Award } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function Hero() {
  const { setActivePage } = useApp();

  return (
    <section className="relative min-h-screen flex items-center">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.pexels.com/photos/941861/pexels-photo-941861.jpeg?auto=compress&cs=tinysrgb&w=1920"
          alt="Restaurant interior"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-stone-950/90 via-stone-950/60 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 bg-amber-600/20 border border-amber-500/30 rounded-full px-4 py-1.5 mb-6">
            <Star size={13} className="text-amber-400 fill-amber-400" />
            <span className="text-amber-300 text-sm font-medium">Michelin Recognized</span>
          </div>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-[1.1] mb-6">
            Where Every{' '}
            <span className="text-amber-400">Bite</span>{' '}
            Tells a Story
          </h1>

          <p className="text-stone-300 text-lg sm:text-xl leading-relaxed mb-10 max-w-lg">
            Crafted with passion, served with love. Experience the finest flavors
            in an atmosphere that feels like home — only more beautiful.
          </p>

          <div className="flex flex-wrap gap-4 mb-16">
            <button
              onClick={() => {
                setActivePage('menu');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 bg-amber-600 hover:bg-amber-700 text-white px-8 py-4 rounded-xl font-semibold text-base transition-all duration-200 hover:shadow-lg hover:shadow-amber-600/30 hover:-translate-y-0.5"
            >
              View Our Menu
              <ArrowRight size={18} />
            </button>
            <button
              onClick={() => {
                setActivePage('about');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white px-8 py-4 rounded-xl font-semibold text-base transition-all duration-200 backdrop-blur-sm"
            >
              Our Story
            </button>
          </div>

          {/* Stats */}
          <div className="flex flex-wrap gap-8">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-amber-600/20 flex items-center justify-center">
                <Star size={18} className="text-amber-400" />
              </div>
              <div>
                <div className="text-white font-bold text-xl">4.9/5</div>
                <div className="text-stone-400 text-sm">Guest Rating</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-amber-600/20 flex items-center justify-center">
                <Users size={18} className="text-amber-400" />
              </div>
              <div>
                <div className="text-white font-bold text-xl">15K+</div>
                <div className="text-stone-400 text-sm">Happy Guests</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-amber-600/20 flex items-center justify-center">
                <Award size={18} className="text-amber-400" />
              </div>
              <div>
                <div className="text-white font-bold text-xl">12</div>
                <div className="text-stone-400 text-sm">Awards Won</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 opacity-60">
        <div className="w-5 h-8 border-2 border-white/40 rounded-full flex items-start justify-center pt-1">
          <div className="w-1 h-2 bg-white rounded-full animate-bounce" />
        </div>
      </div>
    </section>
  );
}
