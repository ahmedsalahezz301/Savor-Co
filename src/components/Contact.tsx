import { useState } from 'react';
import { Send, MapPin, Phone, Mail, Instagram, Facebook, Twitter } from 'lucide-react';

const socialLinks = [
  { icon: Instagram, label: 'Instagram', href: '#', color: 'hover:text-pink-500' },
  { icon: Facebook, label: 'Facebook', href: '#', color: 'hover:text-blue-500' },
  { icon: Twitter, label: 'Twitter', href: '#', color: 'hover:text-sky-500' },
];

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1200);
  };

  return (
    <div className="bg-stone-50 dark:bg-stone-950 pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <span className="text-amber-600 text-sm font-semibold tracking-widest uppercase">Get In Touch</span>
          <h1 className="mt-2 text-4xl sm:text-5xl font-bold text-stone-900 dark:text-white">Contact Us</h1>
          <p className="mt-4 text-stone-500 dark:text-stone-400 max-w-lg mx-auto">
            Whether you'd like to make a reservation, give feedback, or simply say hello — we'd love to hear from you.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Contact Info */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white dark:bg-stone-900 rounded-2xl p-6 shadow-sm">
              <h3 className="font-bold text-stone-900 dark:text-white mb-5">Contact Information</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 bg-amber-100 dark:bg-amber-900/30 rounded-lg flex items-center justify-center shrink-0">
                    <MapPin size={16} className="text-amber-600" />
                  </div>
                  <div>
                    <p className="text-stone-500 dark:text-stone-400 text-xs font-semibold uppercase tracking-wider mb-0.5">Address</p>
                    <p className="text-stone-900 dark:text-white text-sm font-medium">24 Harvest Lane</p>
                    <p className="text-stone-500 dark:text-stone-400 text-sm">San Francisco, CA 94102</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 bg-amber-100 dark:bg-amber-900/30 rounded-lg flex items-center justify-center shrink-0">
                    <Phone size={16} className="text-amber-600" />
                  </div>
                  <div>
                    <p className="text-stone-500 dark:text-stone-400 text-xs font-semibold uppercase tracking-wider mb-0.5">Phone</p>
                    <a href="tel:+14155550123" className="text-stone-900 dark:text-white text-sm font-medium hover:text-amber-600 transition-colors">
                      +1 (415) 555-0123
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 bg-amber-100 dark:bg-amber-900/30 rounded-lg flex items-center justify-center shrink-0">
                    <Mail size={16} className="text-amber-600" />
                  </div>
                  <div>
                    <p className="text-stone-500 dark:text-stone-400 text-xs font-semibold uppercase tracking-wider mb-0.5">Email</p>
                    <a href="mailto:hello@savorandco.com" className="text-stone-900 dark:text-white text-sm font-medium hover:text-amber-600 transition-colors">
                      hello@savorandco.com
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Social */}
            <div className="bg-white dark:bg-stone-900 rounded-2xl p-6 shadow-sm">
              <h3 className="font-bold text-stone-900 dark:text-white mb-4">Follow Us</h3>
              <p className="text-stone-500 dark:text-stone-400 text-sm mb-4">
                Stay up to date with our seasonal menus, special events, and behind-the-scenes moments.
              </p>
              <div className="flex gap-3">
                {socialLinks.map(({ icon: Icon, label, href, color }) => (
                  <a
                    key={label}
                    href={href}
                    aria-label={label}
                    className={`w-10 h-10 bg-stone-100 dark:bg-stone-800 rounded-xl flex items-center justify-center text-stone-500 dark:text-stone-400 transition-all duration-200 ${color} hover:scale-110`}
                  >
                    <Icon size={18} />
                  </a>
                ))}
              </div>
            </div>

            {/* Hours */}
            <div className="bg-amber-600 rounded-2xl p-6 text-white">
              <h3 className="font-bold mb-4">Opening Hours</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between"><span className="text-amber-100">Mon – Fri</span><span className="font-semibold">7:00 AM – 10:00 PM</span></div>
                <div className="flex justify-between"><span className="text-amber-100">Saturday</span><span className="font-semibold">8:00 AM – 11:00 PM</span></div>
                <div className="flex justify-between"><span className="text-amber-100">Sunday</span><span className="font-semibold">9:00 AM – 9:00 PM</span></div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-3 bg-white dark:bg-stone-900 rounded-2xl p-8 shadow-sm">
            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12">
                <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mb-4">
                  <svg className="w-8 h-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-stone-900 dark:text-white mb-2">Message Sent!</h3>
                <p className="text-stone-500 dark:text-stone-400 mb-6">
                  Thank you for reaching out. We'll get back to you within 24 hours.
                </p>
                <button
                  onClick={() => { setSubmitted(false); setForm({ name: '', email: '', subject: '', message: '' }); }}
                  className="px-6 py-2.5 bg-amber-600 text-white rounded-xl font-semibold hover:bg-amber-700 transition-colors"
                >
                  Send Another
                </button>
              </div>
            ) : (
              <>
                <h3 className="font-bold text-stone-900 dark:text-white text-xl mb-6">Send a Message</h3>
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-medium text-stone-700 dark:text-stone-300 mb-1.5">Name</label>
                      <input
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Your name"
                        className="w-full px-4 py-3 bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-xl text-stone-900 dark:text-white placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-stone-700 dark:text-stone-300 mb-1.5">Email</label>
                      <input
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="your@email.com"
                        className="w-full px-4 py-3 bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-xl text-stone-900 dark:text-white placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all text-sm"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-stone-700 dark:text-stone-300 mb-1.5">Subject</label>
                    <select
                      value={form.subject}
                      onChange={(e) => setForm({ ...form, subject: e.target.value })}
                      required
                      className="w-full px-4 py-3 bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-xl text-stone-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all text-sm appearance-none"
                    >
                      <option value="">Select a topic...</option>
                      <option value="reservation">Reservation Inquiry</option>
                      <option value="feedback">Feedback</option>
                      <option value="event">Private Event</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-stone-700 dark:text-stone-300 mb-1.5">Message</label>
                    <textarea
                      required
                      rows={5}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Tell us how we can help..."
                      className="w-full px-4 py-3 bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-xl text-stone-900 dark:text-white placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all resize-none text-sm"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full flex items-center justify-center gap-2 bg-amber-600 hover:bg-amber-700 disabled:bg-amber-400 text-white py-4 rounded-xl font-bold transition-all duration-200 hover:shadow-lg hover:shadow-amber-600/30 active:scale-[0.98]"
                  >
                    {loading ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send size={16} />
                        Send Message
                      </>
                    )}
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
