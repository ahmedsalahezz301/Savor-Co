import { Award, Clock, MapPin, Users, Leaf, ChefHat } from 'lucide-react';

const milestones = [
  { year: '2008', title: 'Our Beginning', desc: 'Founded in a small kitchen by Chef Marco Bellini with a vision to bring authentic flavors to the city.' },
  { year: '2012', title: 'First Award', desc: 'Received our first regional culinary excellence award and expanded to a larger venue.' },
  { year: '2017', title: 'Michelin Recognition', desc: 'Earned our first Michelin star for outstanding cuisine and exceptional dining experience.' },
  { year: '2023', title: 'Today', desc: 'Continuing to innovate with seasonal menus, farm partnerships, and a commitment to sustainability.' },
];

const values = [
  { icon: Leaf, title: 'Farm to Table', desc: 'We source 90% of our ingredients from local farms within 50 miles of our kitchen.' },
  { icon: ChefHat, title: 'Expert Craft', desc: 'Our chefs trained in Lyon, Tokyo, and New York bring world-class techniques to every plate.' },
  { icon: Users, title: 'Community', desc: 'A gathering place for families, celebrations, and everyday moments worth savoring.' },
  { icon: Award, title: 'Excellence', desc: 'Recognized by critics and guides, we hold ourselves to the highest culinary standards.' },
];

const hours = [
  { day: 'Monday – Friday', time: '7:00 AM – 10:00 PM' },
  { day: 'Saturday', time: '8:00 AM – 11:00 PM' },
  { day: 'Sunday', time: '9:00 AM – 9:00 PM' },
];

export default function About() {
  return (
    <div className="bg-stone-50 dark:bg-stone-950 pt-24 pb-20">
      {/* Hero */}
      <section className="relative h-80 sm:h-96 overflow-hidden mb-20">
        <img
          src="https://images.pexels.com/photos/1267320/pexels-photo-1267320.jpeg?auto=compress&cs=tinysrgb&w=1920"
          alt="Restaurant kitchen"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-stone-950/70" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
          <span className="text-amber-400 text-sm font-semibold tracking-widest uppercase mb-3">Since 2008</span>
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">Our Story</h1>
          <p className="text-stone-300 text-lg max-w-xl">
            A passion for food, a love for people, and a dedication to craft — this is Savor & Co.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Values */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <span className="text-amber-600 text-sm font-semibold tracking-widest uppercase">What We Stand For</span>
            <h2 className="mt-2 text-3xl font-bold text-stone-900 dark:text-white">Our Core Values</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="bg-white dark:bg-stone-900 rounded-2xl p-6 text-center hover:shadow-lg transition-shadow duration-300 group">
                <div className="w-12 h-12 bg-amber-100 dark:bg-amber-900/30 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:bg-amber-600 transition-colors">
                  <Icon size={22} className="text-amber-600 group-hover:text-white transition-colors" />
                </div>
                <h3 className="font-bold text-stone-900 dark:text-white mb-2">{title}</h3>
                <p className="text-stone-500 dark:text-stone-400 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Timeline */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <span className="text-amber-600 text-sm font-semibold tracking-widest uppercase">Our Journey</span>
            <h2 className="mt-2 text-3xl font-bold text-stone-900 dark:text-white">Milestones</h2>
          </div>
          <div className="relative">
            <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px bg-stone-200 dark:bg-stone-700 hidden sm:block" />
            <div className="flex flex-col gap-10">
              {milestones.map((m, i) => (
                <div key={m.year} className={`flex flex-col sm:flex-row items-center gap-6 ${i % 2 === 0 ? 'sm:flex-row' : 'sm:flex-row-reverse'}`}>
                  <div className={`flex-1 ${i % 2 === 0 ? 'sm:text-right' : 'sm:text-left'}`}>
                    <div className={`bg-white dark:bg-stone-900 rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow inline-block text-left sm:max-w-xs ${i % 2 === 0 ? 'sm:ml-auto' : ''}`}>
                      <h3 className="font-bold text-stone-900 dark:text-white mb-1">{m.title}</h3>
                      <p className="text-stone-500 dark:text-stone-400 text-sm leading-relaxed">{m.desc}</p>
                    </div>
                  </div>
                  <div className="relative z-10 w-14 h-14 bg-amber-600 rounded-full flex items-center justify-center text-white font-bold text-sm shrink-0 shadow-lg shadow-amber-600/30">
                    {m.year.slice(2)}
                  </div>
                  <div className="flex-1" />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Hours */}
          <div className="bg-white dark:bg-stone-900 rounded-2xl p-8 shadow-sm">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-amber-100 dark:bg-amber-900/30 rounded-xl flex items-center justify-center">
                <Clock size={20} className="text-amber-600" />
              </div>
              <h3 className="font-bold text-stone-900 dark:text-white text-xl">Opening Hours</h3>
            </div>
            <div className="space-y-4">
              {hours.map(({ day, time }) => (
                <div key={day} className="flex justify-between items-center py-2 border-b border-stone-100 dark:border-stone-800 last:border-0">
                  <span className="text-stone-600 dark:text-stone-400 text-sm">{day}</span>
                  <span className="font-semibold text-stone-900 dark:text-white text-sm">{time}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Location */}
          <div className="bg-white dark:bg-stone-900 rounded-2xl p-8 shadow-sm">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-amber-100 dark:bg-amber-900/30 rounded-xl flex items-center justify-center">
                <MapPin size={20} className="text-amber-600" />
              </div>
              <h3 className="font-bold text-stone-900 dark:text-white text-xl">Find Us</h3>
            </div>
            <div className="space-y-4">
              <div>
                <p className="text-stone-500 dark:text-stone-400 text-xs font-semibold tracking-wider uppercase mb-1">Address</p>
                <p className="text-stone-900 dark:text-white font-semibold">24 Harvest Lane</p>
                <p className="text-stone-500 dark:text-stone-400 text-sm">San Francisco, CA 94102</p>
              </div>
              <div>
                <p className="text-stone-500 dark:text-stone-400 text-xs font-semibold tracking-wider uppercase mb-1">Reservations</p>
                <a href="tel:+14155550123" className="text-amber-600 hover:text-amber-700 font-semibold transition-colors">
                  +1 (415) 555-0123
                </a>
              </div>
              <div className="h-40 bg-stone-100 dark:bg-stone-800 rounded-xl overflow-hidden relative mt-2">
                <img
                  src="https://images.pexels.com/photos/2079438/pexels-photo-2079438.jpeg?auto=compress&cs=tinysrgb&w=400"
                  alt="Restaurant exterior"
                  className="w-full h-full object-cover opacity-80 dark:opacity-60"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="bg-white/90 dark:bg-stone-900/90 backdrop-blur-sm rounded-xl px-4 py-2 text-sm font-semibold text-stone-800 dark:text-white shadow-md">
                    📍 Savor & Co. Flagship
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
