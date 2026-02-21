import React, { useEffect, useState } from 'react';
import { X, Mail, Lock, User, ArrowRight, Eye, EyeOff } from 'lucide-react';
interface AuthModalProps {
  onClose: () => void;
  onLogin: (user: {name: string;email: string;}) => void;
}
function getPasswordStrength(pw: string): {
  score: number;
  label: string;
  color: string;
} {
  if (!pw)
  return {
    score: 0,
    label: '',
    color: ''
  };
  let score = 0;
  if (pw.length >= 8) score++;
  if (/[A-Z]/.test(pw)) score++;
  if (/[0-9]/.test(pw)) score++;
  if (/[^A-Za-z0-9]/.test(pw)) score++;
  const map = [
  {
    label: 'Weak',
    color: 'rgba(255,255,255,0.25)'
  },
  {
    label: 'Fair',
    color: 'rgba(255,255,255,0.45)'
  },
  {
    label: 'Good',
    color: 'rgba(255,255,255,0.65)'
  },
  {
    label: 'Strong',
    color: 'rgba(255,255,255,0.90)'
  }];

  return {
    score,
    ...map[Math.max(0, score - 1)]
  };
}
export function AuthModal({ onClose, onLogin }: AuthModalProps) {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 20);
    return () => clearTimeout(t);
  }, []);
  const handleClose = () => {
    setVisible(false);
    setTimeout(onClose, 350);
  };
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && password) {
      onLogin({
        name: name || email.split('@')[0],
        email
      });
      handleClose();
    }
  };
  const strength = getPasswordStrength(password);
  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center p-4"
      style={{
        pointerEvents: 'auto'
      }}>

      {/* Backdrop */}
      <div
        className="absolute inset-0"
        onClick={handleClose}
        style={{
          background: 'rgba(0,0,0,0.75)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          opacity: visible ? 1 : 0,
          transition: 'opacity 0.35s cubic-bezier(0.22, 1, 0.36, 1)'
        }} />


      {/* Modal card */}
      <div
        className="relative w-full max-w-sm"
        style={{
          background: 'rgba(14,14,16,0.85)',
          backdropFilter: 'blur(64px) saturate(180%)',
          WebkitBackdropFilter: 'blur(64px) saturate(180%)',
          border: '1px solid rgba(255,255,255,0.10)',
          borderRadius: '28px',
          padding: '36px 32px 40px',
          boxShadow:
          '0 32px 80px rgba(0,0,0,0.8), inset 0 1px 0 rgba(255,255,255,0.07)',
          opacity: visible ? 1 : 0,
          transform: visible ?
          'translateY(0) scale(1)' :
          'translateY(24px) scale(0.97)',
          transition:
          'opacity 0.4s cubic-bezier(0.22, 1, 0.36, 1), transform 0.4s cubic-bezier(0.22, 1, 0.36, 1)'
        }}>

        {/* Close button */}
        <button
          onClick={handleClose}
          className="absolute top-5 right-5 w-8 h-8 rounded-full flex items-center justify-center"
          style={{
            background: 'rgba(255,255,255,0.06)',
            border: '1px solid rgba(255,255,255,0.08)',
            color: 'rgba(255,255,255,0.45)',
            transition: 'all 0.2s cubic-bezier(0.22, 1, 0.36, 1)'
          }}
          onMouseEnter={(e) => {
            ;(e.currentTarget as HTMLElement).style.background =
            'rgba(255,255,255,0.12)';
            (e.currentTarget as HTMLElement).style.color = 'white';
          }}
          onMouseLeave={(e) => {
            ;(e.currentTarget as HTMLElement).style.background =
            'rgba(255,255,255,0.06)';
            (e.currentTarget as HTMLElement).style.color =
            'rgba(255,255,255,0.45)';
          }}
          onMouseDown={(e) =>
          (e.currentTarget as HTMLElement).style.transform = 'scale(0.88)'
          }
          onMouseUp={(e) =>
          (e.currentTarget as HTMLElement).style.transform = 'scale(1)'
          }>

          <X className="w-4 h-4" />
        </button>

        {/* Logo + header */}
        <div className="text-center mb-8">
          <div
            className="inline-flex items-center justify-center w-12 h-12 rounded-2xl mb-4"
            style={{
              background: 'rgba(255,255,255,0.06)',
              border: '1px solid rgba(255,255,255,0.10)'
            }}>

            <span
              style={{
                fontSize: '20px'
              }}>

              🎬
            </span>
          </div>
          <h2
            className="text-2xl font-black mb-1"
            style={{
              fontFamily: "'Syne', sans-serif",
              color: 'rgba(255,255,255,0.95)',
              letterSpacing: '-0.02em'
            }}>

            {isLogin ? 'Welcome Back' : 'Create Account'}
          </h2>
          <p
            style={{
              fontSize: '13px',
              color: 'rgba(255,255,255,0.40)'
            }}>

            {isLogin ?
            'Sign in to continue watching' :
            'Join free. Start watching today.'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3">
          {/* Name field — sign up only */}
          {!isLogin &&
          <Field
            icon={<User className="w-4 h-4" />}
            label="Name"
            delay="0.05s"
            visible={visible}>

              <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              style={inputBase}
              onFocus={onFocusStyle}
              onBlur={onBlurStyle} />

            </Field>
          }

          {/* Email */}
          <Field
            icon={<Mail className="w-4 h-4" />}
            label="Email"
            delay="0.10s"
            visible={visible}>

            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              required
              style={inputBase}
              onFocus={onFocusStyle}
              onBlur={onBlurStyle} />

          </Field>

          {/* Password */}
          <Field
            icon={<Lock className="w-4 h-4" />}
            label="Password"
            delay="0.15s"
            visible={visible}>

            <input
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
              style={{
                ...inputBase,
                paddingRight: '40px'
              }}
              onFocus={onFocusStyle}
              onBlur={onBlurStyle} />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2"
              style={{
                color: 'rgba(255,255,255,0.30)',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                padding: '2px'
              }}>

              {showPassword ?
              <EyeOff className="w-4 h-4" /> :

              <Eye className="w-4 h-4" />
              }
            </button>
          </Field>

          {/* Password strength */}
          {!isLogin && password.length > 0 &&
          <div className="space-y-1 px-1">
              <div className="flex gap-1">
                {[1, 2, 3, 4].map((i) =>
              <div
                key={i}
                style={{
                  flex: 1,
                  height: '3px',
                  borderRadius: '2px',
                  background:
                  i <= strength.score ?
                  strength.color :
                  'rgba(255,255,255,0.07)',
                  transition:
                  'background 0.35s cubic-bezier(0.22, 1, 0.36, 1)'
                }} />

              )}
              </div>
              {strength.label &&
            <p
              style={{
                fontSize: '11px',
                color: strength.color,
                marginLeft: '2px'
              }}>

                  {strength.label}
                </p>
            }
            </div>
          }

          {/* Forgot password */}
          {isLogin &&
          <div className="text-right">
              <button
              type="button"
              style={{
                fontSize: '12px',
                color: 'rgba(255,255,255,0.35)',
                background: 'none',
                border: 'none',
                cursor: 'pointer'
              }}
              onMouseEnter={(e) =>
              (e.currentTarget as HTMLElement).style.color =
              'rgba(255,255,255,0.70)'
              }
              onMouseLeave={(e) =>
              (e.currentTarget as HTMLElement).style.color =
              'rgba(255,255,255,0.35)'
              }>

                Forgot password?
              </button>
            </div>
          }

          {/* Submit */}
          <div
            style={{
              paddingTop: '8px'
            }}>

            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 font-bold"
              style={{
                background: 'rgba(255,255,255,0.92)',
                color: '#0a0a0c',
                border: 'none',
                borderRadius: '14px',
                padding: '14px',
                fontSize: '14px',
                letterSpacing: '0.01em',
                cursor: 'pointer',
                transition: 'all 0.25s cubic-bezier(0.22, 1, 0.36, 1)',
                boxShadow: '0 4px 20px rgba(0,0,0,0.4)'
              }}
              onMouseEnter={(e) => {
                ;(e.currentTarget as HTMLElement).style.background =
                'rgba(255,255,255,1)';
                (e.currentTarget as HTMLElement).style.transform =
                'scale(1.02)';
                (e.currentTarget as HTMLElement).style.boxShadow =
                '0 8px 32px rgba(255,255,255,0.15)';
              }}
              onMouseLeave={(e) => {
                ;(e.currentTarget as HTMLElement).style.background =
                'rgba(255,255,255,0.92)';
                (e.currentTarget as HTMLElement).style.transform = 'scale(1)';
                (e.currentTarget as HTMLElement).style.boxShadow =
                '0 4px 20px rgba(0,0,0,0.4)';
              }}
              onMouseDown={(e) =>
              (e.currentTarget as HTMLElement).style.transform =
              'scale(0.97)'
              }
              onMouseUp={(e) =>
              (e.currentTarget as HTMLElement).style.transform =
              'scale(1.02)'
              }>

              {isLogin ? 'Sign In' : 'Create Account'}
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </form>

        {/* Divider */}
        <div className="flex items-center gap-3 my-5">
          <div
            style={{
              flex: 1,
              height: '1px',
              background: 'rgba(255,255,255,0.07)'
            }} />

          <span
            style={{
              fontSize: '11px',
              color: 'rgba(255,255,255,0.25)',
              letterSpacing: '0.05em'
            }}>

            OR
          </span>
          <div
            style={{
              flex: 1,
              height: '1px',
              background: 'rgba(255,255,255,0.07)'
            }} />

        </div>

        {/* Social buttons */}
        <div className="flex gap-3">
          {['Continue with Google', 'Continue with Apple'].map((label) =>
          <button
            key={label}
            type="button"
            className="flex-1 flex items-center justify-center gap-2 font-medium"
            style={{
              background: 'rgba(255,255,255,0.05)',
              border: '1px solid rgba(255,255,255,0.09)',
              borderRadius: '12px',
              padding: '11px 8px',
              fontSize: '12px',
              color: 'rgba(255,255,255,0.65)',
              cursor: 'pointer',
              backdropFilter: 'blur(12px)',
              transition: 'all 0.25s cubic-bezier(0.22, 1, 0.36, 1)'
            }}
            onMouseEnter={(e) => {
              ;(e.currentTarget as HTMLElement).style.background =
              'rgba(255,255,255,0.09)';
              (e.currentTarget as HTMLElement).style.color =
              'rgba(255,255,255,0.90)';
              (e.currentTarget as HTMLElement).style.borderColor =
              'rgba(255,255,255,0.16)';
            }}
            onMouseLeave={(e) => {
              ;(e.currentTarget as HTMLElement).style.background =
              'rgba(255,255,255,0.05)';
              (e.currentTarget as HTMLElement).style.color =
              'rgba(255,255,255,0.65)';
              (e.currentTarget as HTMLElement).style.borderColor =
              'rgba(255,255,255,0.09)';
            }}
            onMouseDown={(e) =>
            (e.currentTarget as HTMLElement).style.transform =
            'scale(0.97)'
            }
            onMouseUp={(e) =>
            (e.currentTarget as HTMLElement).style.transform = 'scale(1)'
            }>

              {label.includes('Google') ? '🌐' : '🍎'}{' '}
              {label.replace('Continue with ', '')}
            </button>
          )}
        </div>

        {/* Toggle */}
        <p
          className="text-center mt-6"
          style={{
            fontSize: '13px',
            color: 'rgba(255,255,255,0.35)'
          }}>

          {isLogin ? "Don't have an account? " : 'Already have an account? '}
          <button
            type="button"
            onClick={() => setIsLogin(!isLogin)}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              color: 'rgba(255,255,255,0.75)',
              fontWeight: 600,
              fontSize: '13px',
              transition: 'color 0.2s'
            }}
            onMouseEnter={(e) =>
            (e.currentTarget as HTMLElement).style.color = 'white'
            }
            onMouseLeave={(e) =>
            (e.currentTarget as HTMLElement).style.color =
            'rgba(255,255,255,0.75)'
            }>

            {isLogin ? 'Sign Up' : 'Sign In'}
          </button>
        </p>
      </div>
    </div>);

}
// Shared input base style
const inputBase: React.CSSProperties = {
  width: '100%',
  background: 'rgba(255,255,255,0.04)',
  border: '1px solid rgba(255,255,255,0.09)',
  borderRadius: '12px',
  padding: '12px 16px 12px 40px',
  color: 'white',
  fontSize: '14px',
  outline: 'none',
  transition:
  'border-color 0.25s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.25s cubic-bezier(0.22, 1, 0.36, 1), background 0.25s cubic-bezier(0.22, 1, 0.36, 1)'
};
function onFocusStyle(e: React.FocusEvent<HTMLInputElement>) {
  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.28)';
  e.currentTarget.style.boxShadow = '0 0 0 3px rgba(255,255,255,0.05)';
  e.currentTarget.style.background = 'rgba(255,255,255,0.07)';
}
function onBlurStyle(e: React.FocusEvent<HTMLInputElement>) {
  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.09)';
  e.currentTarget.style.boxShadow = 'none';
  e.currentTarget.style.background = 'rgba(255,255,255,0.04)';
}
// Field wrapper component
function Field({
  icon,
  label,
  delay,
  visible,
  children






}: {icon: React.ReactNode;label: string;delay: string;visible: boolean;children: React.ReactNode;}) {
  return (
    <div
      className="space-y-1"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(10px)',
        transition: `opacity 0.4s cubic-bezier(0.22, 1, 0.36, 1) ${delay}, transform 0.4s cubic-bezier(0.22, 1, 0.36, 1) ${delay}`
      }}>

      <label
        style={{
          fontSize: '11px',
          fontWeight: 600,
          letterSpacing: '0.07em',
          color: 'rgba(255,255,255,0.35)',
          marginLeft: '4px',
          display: 'block',
          textTransform: 'uppercase'
        }}>

        {label}
      </label>
      <div className="relative">
        <div
          className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
          style={{
            color: 'rgba(255,255,255,0.30)'
          }}>

          {icon}
        </div>
        {children}
      </div>
    </div>);

}