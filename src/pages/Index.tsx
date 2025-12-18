import { LanguageProvider } from '@/contexts/LanguageContext';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Menu from '@/components/Menu';
import Gallery from '@/components/Gallery';
import Reservation from '@/components/Reservation';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import MobileActionBar from '@/components/MobileActionBar';

const Index = () => {
  return (
    <LanguageProvider>
      <div className="min-h-screen bg-background">
        <Header />
        <main className="pb-20 lg:pb-0">
          <Hero />
          <About />
          <Menu />
          <Gallery />
          <Reservation />
          <Contact />
        </main>
        <Footer />
        <MobileActionBar />
      </div>
    </LanguageProvider>
  );
};

export default Index;
