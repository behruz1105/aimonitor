import Hero from './components/Hero';
import PainPoints from './components/PainPoints';
import Solution from './components/Solution';
import HowItWorks from './components/HowItWorks';
import Benefits from './components/Benefits';
import Applications from './components/Applications';
import Features from './components/Features';
import Quote from './components/Quote';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-gray-900">
      <Hero />
      <PainPoints />
      <Solution />
      <HowItWorks />
      <Benefits />
      <Applications />
      <Features />
      <Quote />
      <Footer />
    </div>
  );
}

export default App;
