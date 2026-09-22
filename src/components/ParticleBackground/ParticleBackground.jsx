import React, { useEffect, useState } from 'react';
import Particles, { initParticlesEngine } from '@tsparticles/react';
import { loadSlim } from '@tsparticles/slim';

const ParticleBackground = ({ children }) => {
  const [init, setInit] = useState(false);

  useEffect(() => {
    initParticlesEngine(async (engine) => {
      await loadSlim(engine);
    }).then(() => {
      setInit(true);
    });
  }, []);

  return (
    <div style={{ position: 'relative', minHeight: '100vh' }}>
      {init && (
        <Particles
          id="tsparticles"
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            zIndex: 0,
            opacity: 0.35,
          }}
          options={{
            background: { color: { value: 'transparent' } },
            fpsLimit: 60,
            interactivity: {
              events: {
                onHover: { enable: true, mode: 'grab' },
                onClick: { enable: true, mode: 'push' },
              },
              modes: {
                grab: { distance: 140, links: { opacity: 1 } },
                push: { quantity: 2 },
              },
            },
            particles: {
              number: {
                value: 55,
                density: { enable: true, value_area: 900 },
              },
              color: { value: '#ffffff' },
              shape: { type: 'circle' },
              opacity: {
                value: 0.6,
                random: true,
                animation: { enable: true, speed: 1, opacity_min: 0.1, sync: false },
              },
              size: {
                value: 3,
                random: true,
                animation: { enable: true, speed: 4, size_min: 0.1, sync: false },
              },
              links: {
                enable: true,
                distance: 150,
                color: '#ffffff',
                opacity: 0.3,
                width: 1,
              },
              move: {
                enable: true,
                speed: 1.5,
                direction: 'none',
                random: false,
                straight: false,
                outModes: { default: 'bounce' },
              },
            },
            detectRetina: true,
          }}
        />
      )}
      <div style={{ position: 'relative', zIndex: 1 }}>{children}</div>
    </div>
  );
};

export default ParticleBackground;
