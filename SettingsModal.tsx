import React, { useEffect, useState, useRef } from 'react';
import { X, Monitor, Type, Volume2, ChevronDown } from 'lucide-react';
interface SettingsModalProps {
  onClose: () => void;
}
function useFadeIn(ref: React.RefObject<HTMLElement>, delay = 0) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setVisible(true), delay);
        }
      },
      {
        threshold: 0.15
      }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [delay]);
  return visible;
}
function SettingsSection({
  children,
  delay = 0



}: {children: React.ReactNode;delay?: number;}) {
  const ref = useRef<HTMLElement>(null);
  const visible = useFadeIn(ref as React.RefObject<HTMLElement>, delay);
  return (
    <section
      ref={ref}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(16px)',
        transition: `opacity 0.5s cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms, transform 0.5s cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms`
      }}>

      {children}
    </section>);

}
function SmoothToggle({
  checked,
  onChange,
  accent = 'rgba(200,210,255,0.85)'




}: {checked: boolean;onChange: () => void;accent?: string;}) {
  return (
    <button
      onClick={onChange}
      aria-pressed={checked}
      style={{
        width: '48px',
        height: '28px',
        borderRadius: '14px',
        position: 'relative',
        border: '1px solid rgba(255,255,255,0.12)',
        background: checked ? accent : 'rgba(255,255,255,0.08)',
        boxShadow: checked ? `0 0 12px ${accent}40` : 'none',
        transition:
        'background 0.35s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.35s cubic-bezier(0.22, 1, 0.36, 1)',
        cursor: 'pointer',
        flexShrink: 0
      }}
      onMouseDown={(e) =>
      (e.currentTarget as HTMLElement).style.transform = 'scale(0.93)'
      }
      onMouseUp={(e) =>
      (e.currentTarget as HTMLElement).style.transform = 'scale(1)'
      }
      onMouseLeave={(e) =>
      (e.currentTarget as HTMLElement).style.transform = 'scale(1)'
      }>

      <div
        style={{
          position: 'absolute',
          top: '3px',
          left: '3px',
          width: '20px',
          height: '20px',
          borderRadius: '50%',
          background: 'white',
          boxShadow: '0 1px 4px rgba(0,0,0,0.4)',
          transform: checked ? 'translateX(20px)' : 'translateX(0)',
          transition: 'transform 0.35s cubic-bezier(0.22, 1, 0.36, 1)'
        }} />

    </button>);

}
const cardStyle: React.CSSProperties = {
  background: 'rgba(255,255,255,0.04)',
  backdropFilter: 'blur(24px)',
  WebkitBackdropFilter: 'blur(24px)',
  borderRadius: '16px',
  border: '1px solid rgba(255,255,255,0.08)',
  overflow: 'hidden'
};
const rowStyle: React.CSSProperties = {
  padding: '16px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  borderBottom: '1px solid rgba(255,255,255,0.06)'
};
const rowStyleLast: React.CSSProperties = {
  ...rowStyle,
  borderBottom: 'none'
};
export function SettingsModal({ onClose }: SettingsModalProps) {
  const [quality, setQuality] = useState('1080p');
  const [autoPlay, setAutoPlay] = useState(true);
  const [subtitles, setSubtitles] = useState(false);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 20);
    return () => clearTimeout(t);
  }, []);
  const handleClose = () => {
    setVisible(false);
    setTimeout(onClose, 320);
  };
  return (
    <div className="fixed inset-0 z-[70] flex items-end justify-center pointer-events-none">
      {/* Backdrop */}
      <div
        className="absolute inset-0 pointer-events-auto"
        onClick={handleClose}
        style={{
          background: 'rgba(0,0,0,0.70)',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          opacity: visible ? 1 : 0,
          transition: 'opacity 0.35s cubic-bezier(0.22, 1, 0.36, 1)'
        }} />


      {/* Sheet */}
      <div
        className="relative w-full max-w-xl pointer-events-auto flex flex-col"
        style={{
          background: 'rgba(8,8,10,0.94)',
          backdropFilter: 'blur(48px) saturate(180%)',
          WebkitBackdropFilter: 'blur(48px) saturate(180%)',
          borderRadius: '32px 32px 0 0',
          border: '1px solid rgba(255,255,255,0.09)',
          borderBottom: 'none',
          padding: '32px 32px 48px',
          boxShadow: '0 -16px 64px rgba(0,0,0,0.8)',
          height: '70vh',
          opacity: visible ? 1 : 0,
          transform: visible ? 'translateY(0)' : 'translateY(40px)',
          transition:
          'opacity 0.4s cubic-bezier(0.22, 1, 0.36, 1), transform 0.4s cubic-bezier(0.22, 1, 0.36, 1)'
        }}>

        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-black font-syne text-white">Settings</h2>
          <button
            onClick={handleClose}
            style={{
              padding: '8px',
              borderRadius: '50%',
              background: 'rgba(255,255,255,0.06)',
              border: '1px solid rgba(255,255,255,0.08)',
              color: 'rgba(255,255,255,0.5)',
              transition: 'all 0.3s cubic-bezier(0.22, 1, 0.36, 1)',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
            onMouseEnter={(e) => {
              ;(e.currentTarget as HTMLElement).style.color = 'white';
              (e.currentTarget as HTMLElement).style.background =
              'rgba(255,255,255,0.12)';
            }}
            onMouseLeave={(e) => {
              ;(e.currentTarget as HTMLElement).style.color =
              'rgba(255,255,255,0.5)';
              (e.currentTarget as HTMLElement).style.background =
              'rgba(255,255,255,0.06)';
            }}
            onMouseDown={(e) =>
            (e.currentTarget as HTMLElement).style.transform = 'scale(0.90)'
            }
            onMouseUp={(e) =>
            (e.currentTarget as HTMLElement).style.transform = 'scale(1)'
            }>

            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable content */}
        <div className="flex-1 overflow-y-auto custom-scrollbar space-y-8 pr-2">
          {/* Playback */}
          <SettingsSection delay={0}>
            <div
              className="flex items-center gap-2 mb-4"
              style={{
                color: 'rgba(200,210,255,0.8)'
              }}>

              <Monitor className="w-5 h-5" />
              <h3
                style={{
                  fontWeight: 700,
                  fontSize: '12px',
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase'
                }}>

                Playback
              </h3>
            </div>
            <div style={cardStyle}>
              <div style={rowStyle}>
                <div>
                  <div
                    style={{
                      fontWeight: 500,
                      color: 'white',
                      fontSize: '14px'
                    }}>

                    Default Quality
                  </div>
                  <div
                    style={{
                      fontSize: '12px',
                      color: 'rgba(255,255,255,0.45)',
                      marginTop: '2px'
                    }}>

                    Preferred streaming resolution
                  </div>
                </div>
                <div className="relative">
                  <select
                    value={quality}
                    onChange={(e) => setQuality(e.target.value)}
                    style={{
                      appearance: 'none',
                      background: 'rgba(255,255,255,0.07)',
                      color: 'white',
                      fontSize: '13px',
                      fontWeight: 500,
                      padding: '8px 32px 8px 12px',
                      borderRadius: '8px',
                      border: '1px solid rgba(255,255,255,0.12)',
                      outline: 'none',
                      transition:
                      'border-color 0.3s cubic-bezier(0.22, 1, 0.36, 1)',
                      cursor: 'pointer'
                    }}
                    onFocus={(e) =>
                    e.currentTarget.style.borderColor =
                    'rgba(255,255,255,0.30)'
                    }
                    onBlur={(e) =>
                    e.currentTarget.style.borderColor =
                    'rgba(255,255,255,0.12)'
                    }>

                    <option className="bg-black">4K HDR</option>
                    <option className="bg-black">1080p</option>
                    <option className="bg-black">720p</option>
                    <option className="bg-black">Auto</option>
                  </select>
                  <ChevronDown
                    className="absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none"
                    style={{
                      color: 'rgba(255,255,255,0.4)'
                    }} />

                </div>
              </div>
              <div style={rowStyleLast}>
                <div>
                  <div
                    style={{
                      fontWeight: 500,
                      color: 'white',
                      fontSize: '14px'
                    }}>

                    Auto-Play Next
                  </div>
                  <div
                    style={{
                      fontSize: '12px',
                      color: 'rgba(255,255,255,0.45)',
                      marginTop: '2px'
                    }}>

                    Start next episode automatically
                  </div>
                </div>
                <SmoothToggle
                  checked={autoPlay}
                  onChange={() => setAutoPlay(!autoPlay)} />

              </div>
            </div>
          </SettingsSection>

          {/* Subtitles */}
          <SettingsSection delay={80}>
            <div
              className="flex items-center gap-2 mb-4"
              style={{
                color: 'rgba(200,220,255,0.7)'
              }}>

              <Type className="w-5 h-5" />
              <h3
                style={{
                  fontWeight: 700,
                  fontSize: '12px',
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase'
                }}>

                Subtitles
              </h3>
            </div>
            <div style={cardStyle}>
              <div style={rowStyleLast}>
                <div>
                  <div
                    style={{
                      fontWeight: 500,
                      color: 'white',
                      fontSize: '14px'
                    }}>

                    Always On
                  </div>
                  <div
                    style={{
                      fontSize: '12px',
                      color: 'rgba(255,255,255,0.45)',
                      marginTop: '2px'
                    }}>

                    Show subtitles by default
                  </div>
                </div>
                <SmoothToggle
                  checked={subtitles}
                  onChange={() => setSubtitles(!subtitles)}
                  accent="rgba(180,200,255,0.85)" />

              </div>
            </div>
          </SettingsSection>

          {/* Audio */}
          <SettingsSection delay={160}>
            <div
              className="flex items-center gap-2 mb-4"
              style={{
                color: 'rgba(180,200,255,0.7)'
              }}>

              <Volume2 className="w-5 h-5" />
              <h3
                style={{
                  fontWeight: 700,
                  fontSize: '12px',
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase'
                }}>

                Audio
              </h3>
            </div>
            <div style={cardStyle}>
              <div style={rowStyleLast}>
                <div>
                  <div
                    style={{
                      fontWeight: 500,
                      color: 'white',
                      fontSize: '14px'
                    }}>

                    Audio Language
                  </div>
                  <div
                    style={{
                      fontSize: '12px',
                      color: 'rgba(255,255,255,0.45)',
                      marginTop: '2px'
                    }}>

                    Preferred audio track
                  </div>
                </div>
                <div
                  style={{
                    fontSize: '13px',
                    fontWeight: 500,
                    color: 'rgba(255,255,255,0.45)'
                  }}>

                  English (Original)
                </div>
              </div>
            </div>
          </SettingsSection>
        </div>
      </div>
    </div>);

}