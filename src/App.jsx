import Navbar from './components/Navbar';
import Hero from './components/Hero';
import StartSection from './components/StartSection';
import FeaturesChess from './components/FeaturesChess';
import FeaturesGrid from './components/FeaturesGrid';
import Testimonials from './components/Testimonials';
import CtaFooter from './components/CtaFooter';

function App() {
  return (
    <div className="bg-black min-h-screen">
      <Navbar />
      <Hero />
      <div className="relative z-10 bg-black">
        <StartSection />
        <FeaturesChess />
        <FeaturesGrid />
        <Testimonials />
        <CtaFooter />
      </div>
    </div>
  );
}

export default App;
