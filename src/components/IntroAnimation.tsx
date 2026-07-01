import { useState, useEffect } from 'react';

export default function IntroAnimation() {
  const [phase, setPhase] = useState<'visible' | 'fading' | 'gone'>('visible');

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const seen = sessionStorage.getItem('lcg_intro_seen');

    if (prefersReduced || seen) {
      setPhase('gone');
      return;
    }

    const fadeTimer = setTimeout(() => setPhase('fading'), 1600);
    const goneTimer = setTimeout(() => {
      setPhase('gone');
      sessionStorage.setItem('lcg_intro_seen', '1');
    }, 2300);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(goneTimer);
    };
  }, []);

  if (phase === 'gone') return null;

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        background: '#000000',
        zIndex: 1000,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        opacity: phase === 'fading' ? 0 : 1,
        transition: 'opacity 0.7s ease',
        pointerEvents: phase === 'fading' ? 'none' : 'auto',
      }}
    >
      <div
        style={{
          animation: 'introLogoIn 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards',
          textAlign: 'center',
        }}
      >
        <p style={{
          fontSize: 22,
          fontWeight: 800,
          letterSpacing: '0.18em',
          textTransform: 'uppercase',
          color: '#ffffff',
          margin: 0,
          fontFamily: 'Inter, sans-serif',
        }}>
          Levite Commercial
        </p>
        <p style={{
          fontSize: 10,
          fontWeight: 500,
          letterSpacing: '0.32em',
          textTransform: 'uppercase',
          color: 'var(--accent-400)',
          margin: '6px 0 0 0',
          fontFamily: 'Inter, sans-serif',
        }}>
          Group
        </p>
        <div style={{
          width: 32,
          height: 2,
          background: 'var(--accent-600)',
          margin: '16px auto 0',
        }} />
      </div>
    </div>
  );
}
