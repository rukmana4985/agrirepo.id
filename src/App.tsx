import { MessageSquare } from 'lucide-react';
import Header from './components/Header';
import Hero from './components/Hero';
import Stats from './components/Stats';
import Collection from './components/Collection';
import Distribution from './components/Distribution';
import Analysis from './components/Analysis';
import Testimonials from './components/Testimonials';
import Services from './components/Services';
import News from './components/News';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-[#fff8ef] text-[#201b0c] selection:bg-[#386641] selection:text-white">
      <Header />
      <main>
        <Hero />
        <Stats />
        <Collection />
        <Distribution />
        <Analysis />
        <Testimonials />
        <Services />
        <News />
      </main>
      <Footer />

      {/* Floating Action Button */}
      <button className="fixed bottom-6 right-6 md:bottom-10 md:right-10 w-16 h-16 md:w-20 md:h-20 bg-[#204e2b] text-white rounded-full shadow-2xl flex items-center justify-center group active:scale-90 transition-all z-[100] hover:rotate-6">
        <MessageSquare size={28} className="md:size-[32px] group-hover:scale-110 transition-transform" />
      </button>
    </div>
  );
}
