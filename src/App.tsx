import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Work from './components/Work';
import Clients from './components/Clients';
import Contact from './components/Contact';
import { LoadingScreen } from './components/LoadingScreen';
import { FilmGrain } from './components/ui/FilmGrain';

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);

    // Prevent body scroll during loading
    if (isLoading) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [isLoading]);

  // Handle loading complete
  const handleLoadingComplete = () => {
    setIsLoading(false);
  };

  // Don't render anything during SSR
  if (!isMounted) {
    return null;
  }

  return (
    <div
      className="relative min-h-screen"
      style={{ backgroundColor: 'var(--bg-primary)' }}
    >
      {/* Loading screen */}
      {isLoading && (
        <LoadingScreen onComplete={handleLoadingComplete} minDuration={2500} />
      )}

      {/* Film grain overlay - subtle texture */}
      <FilmGrain />

      {/* Navigation */}
      <Navbar />

      {/* Main content */}
      <main>
        <Hero />
        <About />
        <Work />
        <Clients />
        <Contact />
      </main>
    </div>
  );
}

export default App;