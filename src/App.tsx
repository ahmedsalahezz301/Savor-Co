import { AppProvider, useApp } from './context/AppContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FeaturedDishes from './components/FeaturedDishes';
import HomeAboutPreview from './components/HomeAboutPreview';
import MenuSection from './components/MenuSection';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CartSidebar from './components/CartSidebar';
import ItemModal from './components/ItemModal';

function AppContent() {
  const { activePage } = useApp();

  return (
    <div className="min-h-screen bg-stone-50 dark:bg-stone-950 transition-colors duration-300">
      <Navbar />

      <main>
        {activePage === 'home' && (
          <>
            <Hero />
            <FeaturedDishes />
            <HomeAboutPreview />
          </>
        )}
        {activePage === 'menu' && <MenuSection />}
        {activePage === 'about' && <About />}
        {activePage === 'contact' && <Contact />}
      </main>

      <Footer />
      <CartSidebar />
      <ItemModal />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
