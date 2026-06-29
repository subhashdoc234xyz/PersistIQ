import React, { useEffect, useState } from 'react';
import Navbar from './Navbar';
import Footer from './Footer';

const PageWrapper = ({ children, animatedBg = true, className = "", mainClassName = "" }) => {
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    if (animatedBg) {
      const newParticles = Array.from({ length: 30 }).map((_, i) => ({
        id: i,
        left: `${Math.random() * 100}%`,
        bottom: `${Math.random() * 100}%`,
        delay: `${Math.random() * 5}s`,
        duration: `${Math.random() * 10 + 10}s`,
        size: `${Math.random() * 3 + 1}px`,
      }));
      setParticles(newParticles);
    }
  }, [animatedBg]);

  return (
    <div className={`min-h-screen bg-obsidian-dark relative overflow-x-hidden flex flex-col ${className}`}>
      {/* Background Elements */}
      {animatedBg && (
        <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
          {/* Radial Gradients */}
          <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-obsidian-blue/20 blur-[120px] rounded-full"></div>
          <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-obsidian-accent/10 blur-[120px] rounded-full"></div>

          {/* Floating Particles */}
          {particles.map(p => (
            <span
              key={p.id}
              className="absolute bg-white/40 rounded-full"
              style={{
                left: p.left,
                bottom: '-20px',
                width: p.size,
                height: p.size,
                animation: `particle-drift ${p.duration} linear infinite`,
                animationDelay: p.delay,
              }}
            />
          ))}
        </div>
      )}

      <Navbar />

      <main className={`relative z-10 pt-24 pb-12 flex-1 flex flex-col ${mainClassName}`}>
        {children}
      </main>

      <Footer />
    </div>
  );
};

export default PageWrapper;
