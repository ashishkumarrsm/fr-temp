import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { LogoWall } from './components/LogoWall';
import { Features } from './components/Features';
import { InteractiveDemo } from './components/InteractiveDemo';
import { MetricSpotlight } from './components/MetricSpotlight';
import { Pricing } from './components/Pricing';
import { Testimonials } from './components/Testimonials';
import { FAQ } from './components/FAQ';
import { CTA } from './components/CTA';
import { Footer } from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="relative min-h-screen bg-[#030303] text-zinc-300 font-sans selection:bg-purple-500/30 selection:text-white antialiased">
      {/* Background ambient radial grid */}
      <div className="fixed inset-0 glow-radial-ambient -z-30 pointer-events-none opacity-40" />

      {/* Header Sticky Navbar */}
      <Navbar />

      {/* Main Sections */}
      <main>
        <Hero />
        <LogoWall />
        <Features />
        <InteractiveDemo />
        <MetricSpotlight />
        <Pricing />
        <Testimonials />
        <FAQ />
        <CTA />
      </main>

      {/* Symmetrical Footer */}
      <Footer />
    </div>
  );
};

export default App;
