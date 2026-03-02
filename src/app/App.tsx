import { useState } from 'react';
import { ParticleBackground } from './components/ParticleBackground';
import { Navigation } from './components/Navigation';
import { Homepage } from './components/Homepage';
import { ProductPage } from './components/ProductPage';

export default function App() {
  const [currentPage, setCurrentPage] = useState<'home' | 'product'>('home');

  return (
    <div className="bg-black min-h-screen text-white overflow-x-hidden">
      {/* Particle Background */}
      <ParticleBackground />

      {/* Navigation HUD */}
      <Navigation onNavigate={setCurrentPage} />

      {/* Main Content */}
      <main className="relative z-10">
        {currentPage === 'home' ? (
          <Homepage onNavigate={setCurrentPage} />
        ) : (
          <ProductPage />
        )}
      </main>

      {/* Vignette Effect */}
      <div 
        className="fixed inset-0 pointer-events-none z-50"
        style={{
          background: 'radial-gradient(circle at center, transparent 0%, rgba(0,0,0,0.5) 100%)',
        }}
      />

      {/* Custom Cursor Effect */}
      <style>{`
        body {
          cursor: crosshair;
        }
        button, a {
          cursor: pointer;
        }
      `}</style>
    </div>
  );
}
