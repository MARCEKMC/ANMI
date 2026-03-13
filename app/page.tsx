import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Stats from '@/components/Stats';
import NutritionTools from '@/components/NutritionTools';
import PeruMap from '@/components/PeruMap';
import InstitutionalInfo from '@/components/InstitutionalInfo';
import Footer from '@/components/Footer';
import BotWidget from '@/components/BotWidget';

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <NutritionTools />
        <PeruMap />
        <InstitutionalInfo />
      </main>
      <Footer />
      <BotWidget />
    </>
  );
}
