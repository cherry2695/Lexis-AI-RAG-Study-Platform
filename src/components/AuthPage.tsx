import { useState, useEffect, useRef, type FormEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Eye,
  EyeOff,
  Lock,
  Mail,
  User,
  CheckCircle2,
  Sparkles,
  ShieldCheck,
} from 'lucide-react';

interface AuthPageProps {
  onBackToHome: () => void;
  onLoginSuccess?: (email: string) => void;
  initialMode?: 'login' | 'signup';
}

export function AuthPage({ onBackToHome, onLoginSuccess, initialMode = 'login' }: AuthPageProps) {
  const [authMode, setAuthMode] = useState<'login' | 'signup'>(initialMode);
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);

  // Video Intro & Static Background State
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isVideoPlaying, setIsVideoPlaying] = useState(true);
  const [isIntroComplete, setIsIntroComplete] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
  });

  const customEase: [number, number, number, number] = [0.16, 1, 0.3, 1];

  // Control video playback sequence
  useEffect(() => {
    const video = videoRef.current;
    let fallbackTimer: NodeJS.Timeout | null = null;

    if (video) {
      video.currentTime = 0;
      video.playbackRate = 1.45; // Increase playback speed to make intro snappy and short

      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            setIsVideoPlaying(true);
            // End intro after a crisp ~2.3s if video hasn't finished naturally
            fallbackTimer = setTimeout(() => {
              handleVideoEnded();
            }, 2300);
          })
          .catch(() => {
            // Autoplay restricted fallback - reveal card with current frame
            setIsIntroComplete(true);
            setIsVideoPlaying(false);
          });
      }
    }

    return () => {
      if (fallbackTimer) clearTimeout(fallbackTimer);
    };
  }, []);

  const handleVideoEnded = () => {
    if (videoRef.current) {
      // Pause on current/final static frame of the video so it serves as the static background
      videoRef.current.pause();
    }
    setIsVideoPlaying(false);
    setIsIntroComplete(true);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formData.email || !formData.password || (authMode === 'signup' && !formData.fullName)) {
      return;
    }

    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setIsSuccess(true);
      setTimeout(() => {
        if (onLoginSuccess) {
          onLoginSuccess(formData.email);
        } else {
          onBackToHome();
        }
      }, 1400);
    }, 800);
  };

  const handleSocialAuth = (provider: string) => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setIsSuccess(true);
      setTimeout(() => {
        if (onLoginSuccess) {
          onLoginSuccess('user@company.com');
        } else {
          onBackToHome();
        }
      }, 1200);
    }, 700);
  };

  return (
    <div
      id="auth-page-container"
      className="relative h-screen max-h-screen w-full overflow-hidden bg-black text-[#E1E0CC] flex flex-col justify-between select-none"
    >
      {/* Full-Screen Video: Plays on entry, then freezes on the static end frame */}
      <video
        ref={videoRef}
        id="auth-background-video"
        src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260808_112712_da9d53df-6d27-4b12-bdf6-aa9dc2622bdf.mp4"
        autoPlay
        muted
        playsInline
        onEnded={handleVideoEnded}
        className="absolute inset-0 w-full h-full object-cover select-none pointer-events-none z-0"
      />

      {/* Atmospheric Overlays for Readability & High-End Aesthetic */}
      <div
        id="auth-noise-overlay"
        aria-hidden="true"
        className="noise-overlay absolute inset-0 opacity-[0.35] mix-blend-overlay pointer-events-none z-[1]"
      />
      <motion.div
        id="auth-gradient-overlay"
        aria-hidden="true"
        initial={{ opacity: 0.2 }}
        animate={{ opacity: isIntroComplete ? 1 : 0.3 }}
        transition={{ duration: 0.8 }}
        className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/85 pointer-events-none z-[2]"
      />

      {/* Top Bar Header */}
      <header
        id="auth-top-header"
        className="relative z-20 w-full px-5 sm:px-8 py-3 sm:py-4 flex items-center justify-between shrink-0"
      >
        {/* Brand Logo */}
        <button
          id="auth-brand-logo-btn"
          type="button"
          onClick={onBackToHome}
          className="flex items-center gap-1.5 group cursor-pointer select-none"
        >
          <span className="font-semibold text-base sm:text-lg text-[#E1E0CC] tracking-tight group-hover:text-primary transition-colors">
            Lexis AI
          </span>
          <span className="text-primary text-xs sm:text-sm font-bold leading-none select-none">
            *
          </span>
        </button>

        {/* Action Controls in Header */}
        <div className="flex items-center gap-2">
          {/* Back to Home Button */}
          <button
            id="auth-back-to-home-btn"
            type="button"
            onClick={onBackToHome}
            className="inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-1.5 rounded-full bg-black/60 hover:bg-black/90 text-xs text-primary/80 hover:text-[#E1E0CC] border border-white/10 hover:border-primary/40 backdrop-blur-md transition-all cursor-pointer shadow-lg"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Home</span>
          </button>
        </div>
      </header>

      {/* Main Centered Authentication Card */}
      <main
        id="auth-main-content"
        className="relative z-20 flex-1 flex items-center justify-center px-4 py-4 sm:py-6 overflow-y-auto custom-scrollbar"
      >
        <AnimatePresence>
          {isIntroComplete && (
            <motion.div
              key="auth-card-container"
              id="auth-card"
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.55, ease: customEase }}
              className="w-full max-w-[420px] sm:max-w-[440px] bg-[#0e0e0e]/92 border border-white/15 rounded-3xl p-7 sm:p-8 backdrop-blur-2xl shadow-2xl relative overflow-hidden my-auto"
            >
              {isSuccess ? (
                /* Success Feedback State */
                <motion.div
                  id="auth-success-state"
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="py-10 text-center flex flex-col items-center justify-center space-y-3"
                >
                  <div className="w-14 h-14 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center text-primary">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-medium text-[#E1E0CC] tracking-tight">
                    {authMode === 'login' ? 'Welcome Back' : 'Account Created'}
                  </h3>
                  <p className="text-xs sm:text-sm text-primary/70 max-w-xs leading-relaxed font-light">
                    {authMode === 'login'
                      ? 'Successfully authenticated. Accessing your Lexis AI workspace...'
                      : 'Your workspace has been provisioned. Redirecting to dashboard...'}
                  </p>
                </motion.div>
              ) : (
                <>
                  {/* Card Header & Tab Switcher */}
                  <div className="text-center mb-4 sm:mb-5">
                    <div className="inline-flex items-center gap-1.5 text-primary text-[11px] font-mono uppercase tracking-widest mb-2 border border-primary/20 bg-primary/10 px-3 py-0.5 rounded-full">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Workspace Security</span>
                    </div>
                    <h2 className="text-xl sm:text-2xl font-medium tracking-tight text-[#E1E0CC]">
                      {authMode === 'login' ? 'Sign in to Lexis AI' : 'Create an Account'}
                    </h2>
                    <p className="text-xs text-primary/70 font-light mt-1">
                      {authMode === 'login'
                        ? 'Enter your credentials to access your document indexes.'
                        : 'Start turning scattered files into instant answers.'}
                    </p>
                  </div>

                  {/* Toggle Tabs: Login vs Signup */}
                  <div
                    id="auth-mode-tabs"
                    className="grid grid-cols-2 bg-black/60 p-1 rounded-xl border border-white/10 mb-4"
                  >
                    <button
                      id="auth-tab-login"
                      type="button"
                      onClick={() => setAuthMode('login')}
                      className={`py-2 text-xs sm:text-sm font-medium rounded-lg transition-all cursor-pointer ${
                        authMode === 'login'
                          ? 'bg-primary text-black shadow-sm'
                          : 'text-primary/70 hover:text-[#E1E0CC]'
                      }`}
                    >
                      Log In
                    </button>
                    <button
                      id="auth-tab-signup"
                      type="button"
                      onClick={() => setAuthMode('signup')}
                      className={`py-2 text-xs sm:text-sm font-medium rounded-lg transition-all cursor-pointer ${
                        authMode === 'signup'
                          ? 'bg-primary text-black shadow-sm'
                          : 'text-primary/70 hover:text-[#E1E0CC]'
                      }`}
                    >
                      Sign Up
                    </button>
                  </div>

                  {/* Social Login / Quick Connect */}
                  <div className="mb-4">
                    <button
                      id="auth-google-btn"
                      type="button"
                      onClick={() => handleSocialAuth('Google')}
                      className="w-full py-2.5 px-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-primary/40 text-xs sm:text-sm font-medium text-[#E1E0CC] flex items-center justify-center gap-3 transition-all cursor-pointer"
                    >
                      <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
                        <path
                          fill="#EA4335"
                          d="M12 5c1.6 0 3 .6 4.1 1.6l3.1-3.1C17.3 1.7 14.8 1 12 1 7.4 1 3.5 3.6 1.6 7.4l3.7 2.9C6.2 7.4 8.9 5 12 5z"
                        />
                        <path
                          fill="#4285F4"
                          d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.6h6.5c-.3 1.5-1.1 2.8-2.4 3.7l3.7 2.9c2.2-2 3.7-5 3.7-8.9z"
                        />
                        <path
                          fill="#FBBC05"
                          d="M5.3 14.7c-.2-.7-.4-1.4-.4-2.2s.2-1.5.4-2.2L1.6 7.4C.6 9.4 0 10.6 0 12s.6 2.6 1.6 4.6l3.7-1.9z"
                        />
                        <path
                          fill="#34A853"
                          d="M12 23c3.2 0 6-1.1 8-3l-3.7-2.9c-1.1.7-2.5 1.2-4.3 1.2-3.1 0-5.8-2.1-6.7-5L1.6 16.2C3.5 20.4 7.4 23 12 23z"
                        />
                      </svg>
                      <span>Continue with Google</span>
                    </button>
                  </div>

                  <div className="relative flex items-center justify-center mb-4">
                    <div className="border-t border-white/10 w-full" />
                    <span className="bg-[#0e0e0e] px-3 text-[10px] text-primary/50 uppercase tracking-widest font-mono shrink-0">
                      Or with email
                    </span>
                    <div className="border-t border-white/10 w-full" />
                  </div>

                  {/* Interactive Authentication Form */}
                  <form onSubmit={handleSubmit} className="space-y-3">
                    <AnimatePresence mode="wait">
                      {authMode === 'signup' && (
                        <motion.div
                          key="signup-name-field"
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.2 }}
                        >
                          <label
                            htmlFor="auth-fullname"
                            className="block text-xs font-mono uppercase tracking-wider text-primary/70 mb-1.5"
                          >
                            Full Name
                          </label>
                          <div className="relative">
                            <User className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#E1E0CC]/50" />
                            <input
                              id="auth-fullname"
                              type="text"
                              required={authMode === 'signup'}
                              placeholder="Alex Morgan"
                              value={formData.fullName}
                              onChange={(e) =>
                                setFormData({ ...formData, fullName: e.target.value })
                              }
                              className="w-full bg-[#181818] border border-white/10 rounded-xl pl-10 pr-4 py-2 sm:py-2.5 text-xs sm:text-sm text-[#E1E0CC] placeholder:text-[#E1E0CC]/35 focus:outline-none focus:border-primary/60 transition-colors"
                            />
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Email Field */}
                    <div>
                      <label
                        htmlFor="auth-email"
                        className="block text-xs font-mono uppercase tracking-wider text-primary/70 mb-1.5"
                      >
                        Work Email
                      </label>
                      <div className="relative">
                        <Mail className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#E1E0CC]/50" />
                        <input
                          id="auth-email"
                          type="email"
                          required
                          placeholder="alex@company.com"
                          value={formData.email}
                          onChange={(e) =>
                            setFormData({ ...formData, email: e.target.value })
                          }
                          className="w-full bg-[#181818] border border-white/10 rounded-xl pl-10 pr-4 py-2 sm:py-2.5 text-xs sm:text-sm text-[#E1E0CC] placeholder:text-[#E1E0CC]/35 focus:outline-none focus:border-primary/60 transition-colors"
                        />
                      </div>
                    </div>

                    {/* Password Field */}
                    <div>
                      <div className="flex items-center justify-between mb-1.5">
                        <label
                          htmlFor="auth-password"
                          className="block text-xs font-mono uppercase tracking-wider text-primary/70"
                        >
                          Password
                        </label>
                        {authMode === 'login' && (
                          <a
                            href="#forgot"
                            onClick={(e) => {
                              e.preventDefault();
                              alert('Password reset link has been dispatched to your email.');
                            }}
                            className="text-[11px] text-primary/70 hover:text-primary transition-colors"
                          >
                            Forgot password?
                          </a>
                        )}
                      </div>
                      <div className="relative">
                        <Lock className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#E1E0CC]/50" />
                        <input
                          id="auth-password"
                          type={showPassword ? 'text' : 'password'}
                          required
                          placeholder="••••••••••••"
                          value={formData.password}
                          onChange={(e) =>
                            setFormData({ ...formData, password: e.target.value })
                          }
                          className="w-full bg-[#181818] border border-white/10 rounded-xl pl-10 pr-10 py-2 sm:py-2.5 text-xs sm:text-sm text-[#E1E0CC] placeholder:text-[#E1E0CC]/35 focus:outline-none focus:border-primary/60 transition-colors"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-[#E1E0CC]/50 hover:text-primary transition-colors cursor-pointer"
                        >
                          {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      </div>
                    </div>

                    {/* Remember Me / Terms Checkbox */}
                    <div className="flex items-center justify-between pt-1">
                      <label className="flex items-center gap-2 cursor-pointer select-none">
                        <input
                          type="checkbox"
                          checked={rememberMe}
                          onChange={(e) => setRememberMe(e.target.checked)}
                          className="w-3.5 h-3.5 rounded border-white/20 bg-[#181818] text-primary focus:ring-0 focus:ring-offset-0 cursor-pointer"
                        />
                        <span className="text-xs text-primary/70">
                          {authMode === 'login'
                            ? 'Keep me signed in on this device'
                            : 'I agree to the Terms of Service'}
                        </span>
                      </label>
                    </div>

                    {/* Primary Submit Button */}
                    <button
                      id="auth-submit-btn"
                      type="submit"
                      disabled={isLoading}
                      className="w-full py-3 bg-primary text-black font-medium text-xs sm:text-sm rounded-full cursor-pointer hover:bg-[#E1E0CC] transition-all flex items-center justify-center gap-2 group disabled:opacity-60 shadow-lg mt-2"
                    >
                      <span>
                        {isLoading
                          ? 'Authenticating...'
                          : authMode === 'login'
                          ? 'Log In to Workspace'
                          : 'Create Free Account'}
                      </span>
                      <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                    </button>
                  </form>

                  {/* Demo Credentials Helper */}
                  <div className="mt-3.5 pt-2.5 border-t border-white/[0.08] text-center">
                    <button
                      type="button"
                      onClick={() => {
                        setFormData({
                          fullName: 'Alex Morgan',
                          email: 'alex.morgan@lexis-demo.io',
                          password: 'DemoPassword2026!',
                        });
                      }}
                      className="text-xs text-primary/60 hover:text-primary underline transition-colors cursor-pointer"
                    >
                      ⚡ Autofill demo credentials
                    </button>
                  </div>
                </>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer Details */}
      <footer
        id="auth-footer"
        className="relative z-20 w-full py-2.5 px-6 text-center text-[10px] sm:text-[11px] text-primary/50 font-light flex items-center justify-center gap-4 border-t border-white/5 shrink-0"
      >
        <div className="flex items-center gap-1.5">
          <ShieldCheck className="w-3 h-3 text-primary/60" />
          <span>SOC-2 Type II Certified &bull; 256-Bit TLS Ingestion</span>
        </div>
      </footer>
    </div>
  );
}
