import { UtensilsCrossed, Instagram, Facebook, Twitter, Heart } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Page } from '../types';

const links: { label: string; page: Page }[] = [
  { label: 'Home', page: 'home' },
  { label: 'Menu', page: 'menu' },
  { label: 'About', page: 'about' },
  { label: 'Contact', page: 'contact' },
];

export default function Footer() {
  const { setActivePage } = useApp();

  const handleNav = (page: Page) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-stone-900 dark:bg-stone-950 text-stone-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 bg-amber-600 rounded-lg flex items-center justify-center">
                <UtensilsCrossed size={17} className="text-white" />
              </div>
              <div className="leading-none">
                <div className="font-bold text-white text-lg">Savor & Co.</div>
                <div className="text-amber-500 text-xs tracking-widest">FINE DINING</div>
              </div>
            </div>
            <p className="text-stone-500 text-sm leading-relaxed mb-6 max-w-xs">
              Where every bite tells a story. Crafted with passion, served with love since 2008.
            </p>
            <div className="flex gap-3">
              {[Instagram, Facebook, Twitter].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-9 h-9 bg-stone-800 hover:bg-amber-600 rounded-lg flex items-center justify-center text-stone-400 hover:text-white transition-all duration-200"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-bold text-white text-sm tracking-wider uppercase mb-4">Explore</h4>
            <ul className="space-y-3">
              {links.map(({ label, page }) => (
                <li key={page}>
                  <button
                    onClick={() => handleNav(page)}
                    className="text-stone-500 hover:text-amber-400 text-sm transition-colors"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-white text-sm tracking-wider uppercase mb-4">Contact</h4>
            <ul className="space-y-3 text-sm text-stone-500">
              <li>24 Harvest Lane</li>
              <li>San Francisco, CA 94102</li>
              <li>
                <a href="tel:+14155550123" className="hover:text-amber-400 transition-colors">
                  +1 (415) 555-0123
                </a>
              </li>
              <li>
                <a href="mailto:hello@savorandco.com" className="hover:text-amber-400 transition-colors">
                  hello@savorandco.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-stone-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-600">
          <p>© 2024 Savor & Co. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Made with <Heart size={11} className="text-red-500 fill-red-500" /> in San Francisco
          </p>
        </div>
      </div>
    </footer>
  );
}
