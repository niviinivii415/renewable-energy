import { useRef, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Projects from './components/Projects';
import TrendingProducts from './components/TrendingProducts';
import FAQ from './components/FAQ';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import { useScrollProgress } from './hooks/useScrollProgress';
import './App.css';
import './styles/CinematicScene.css';
import './styles/Solutions.css';

export default function App() {
  const trackRef = useRef(null);
  const [navTheme, setNavTheme] = useState('hero');
  const [contactOpen, setContactOpen] = useState(false);

  const { subscribe } = useScrollProgress({
    trackRef,
    onThemeChange: setNavTheme,
  });

  return (
    <div className="leeward-app">
      <Navbar theme={navTheme} onContactClick={() => setContactOpen(true)} />

      {/* Hero */}
      <section className="cinematic-track" ref={trackRef} aria-label="Hero">
        <div className="cinematic-sticky">
          <Hero subscribe={subscribe} />
        </div>
      </section>

      {/* Group B: Continuous Solar Sunset Background */}
      <div className="bg-group-b">
        <TrendingProducts />
        <Projects />
        <FAQ />
        <ContactSection onOpenContact={() => setContactOpen(true)} />
      </div>

      {/* Footer outside both background wrappers */}
      <Footer
        contactOpen={contactOpen}
        onOpenContact={() => setContactOpen(true)}
        onCloseContact={() => setContactOpen(false)}
      />
    </div>
  );
}
