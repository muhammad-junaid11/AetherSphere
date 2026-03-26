import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import Analytics from './components/Analytics';
import Pricing from './components/Pricing';
import Footer from './components/Footer';

function App() {
  return (
    <main className="min-h-screen bg-[#F0F4F8]">
      <Navbar />
      <Hero />
      <Features />
      <Analytics />
      <Pricing />
      <Footer />
    </main>
  );
}

export default App;