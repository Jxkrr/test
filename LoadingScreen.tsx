import React, { useEffect, useState } from 'react';
import { Rocket } from 'lucide-react';
interface LoadingScreenProps {
  onFinished?: () => void;
}
export function LoadingScreen({ onFinished }: LoadingScreenProps) {
  const [phase, setPhase] = useState<'visible' | 'fading' | 'done'>('visible');
  useEffect(() => {
    const fadeTimer = setTimeout(() => setPhase('fading'), 1600);
    const doneTimer = setTimeout(() => {
      setPhase('done');
      if (onFinished) onFinished();
    }, 2100);
    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(doneTimer);
    };
  }, [onFinished]);
  if (phase === 'done') return null;
  return (
    <div
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center"
      style={{
        background: '#000',
        opacity: phase === 'fading' ? 0 : 1,
        transition: 'opacity 0.5s cubic-bezier(0.22, 1, 0.36, 1)',
        pointerEvents: phase === 'fading' ? 'none' : 'auto'
      }}>

      {/* Outer ambient glow */}
      <div
        className="relative flex items-center justify-center mb-7"
        style={{
          width: '96px',
          height: '96px'
        }}>

        {/* Pulsing glow ring */}
        <div
          style={{
            position: 'absolute',
            inset: '-12px',
            borderRadius: '50%',
            background:
            'radial-gradient(circle, rgba(255,255,255,0.07) 0%, transparent 70%)',
            animation: 'rocketGlow 2s ease-in-out infinite'
          }} />

        {/* Secondary pulse ring */}
        <div
          style={{
            position: 'absolute',
            inset: '-4px',
            borderRadius: '50%',
            border: '1px solid rgba(255,255,255,0.08)',
            animation: 'rocketRing 2s ease-in-out infinite'
          }} />


        {/* Glass circle */}
        <div
          className="relative flex items-center justify-center w-full h-full rounded-full"
          style={{
            background:
            'linear-gradient(135deg, rgba(255,255,255,0.12), rgba(255,255,255,0.04))',
            backdropFilter: 'blur(24px)',
            WebkitBackdropFilter: 'blur(24px)',
            border: '1px solid rgba(255,255,255,0.14)',
            boxShadow:
            '0 8px 32px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.10)',
            animation: 'rocketFloat 2.4s ease-in-out infinite'
          }}>

          <Rocket
            className="w-9 h-9"
            style={{
              color: 'rgba(255,255,255,0.90)'
            }} />

        </div>
      </div>

      {/* Wordmark */}
      <h1
        style={{
          fontFamily: "'Syne', sans-serif",
          fontSize: '1.5rem',
          fontWeight: 800,
          letterSpacing: '0.18em',
          color: 'rgba(255,255,255,0.85)',
          animation:
          'rocketFadeIn 0.6s cubic-bezier(0.22, 1, 0.36, 1) 0.2s both'
        }}>

        CINESTREAM
      </h1>

      {/* Subtle tagline */}
      <p
        style={{
          marginTop: '8px',
          fontSize: '11px',
          letterSpacing: '0.12em',
          color: 'rgba(255,255,255,0.25)',
          animation:
          'rocketFadeIn 0.6s cubic-bezier(0.22, 1, 0.36, 1) 0.4s both'
        }}>

        LOADING YOUR UNIVERSE
      </p>

      <style>{`
        @keyframes rocketFloat {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-6px); }
        }
        @keyframes rocketGlow {
          0%, 100% { opacity: 0.6; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.15); }
        }
        @keyframes rocketRing {
          0%, 100% { opacity: 0.4; transform: scale(1); }
          50% { opacity: 0.8; transform: scale(1.08); }
        }
        @keyframes rocketFadeIn {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>);

}