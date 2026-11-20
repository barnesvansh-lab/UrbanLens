import React, { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Eye, EyeOff, MapPin, BarChart3, Building2, TrendingUp } from 'lucide-react';

export const Login: React.FC = () => {
  const { isAuthenticated, login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // If already logged in, redirect to dashboard
  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    // Brief delay for UX polish
    await new Promise((r) => setTimeout(r, 600));

    const result = login(email, password);
    if (!result.success) {
      setError(result.error || 'Login failed');
    }
    setIsLoading(false);
  };

  const fillDemo = () => {
    setEmail('demo@urbanlens.com');
    setPassword('demo123');
    setError('');
  };

  return (
    <div className="min-h-screen flex">
      {/* ─── Left Panel: Branded Hero ─── */}
      <div className="hidden lg:flex lg:w-[55%] relative overflow-hidden bg-forest">
        {/* Subtle geometric pattern overlay */}
        <div className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />

        {/* Gradient overlays for depth */}
        <div className="absolute inset-0 bg-gradient-to-br from-forest via-forest-light/80 to-forest" />
        <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-black/20 to-transparent" />

        {/* Content */}
        <div className="relative z-10 flex flex-col justify-between p-12 xl:p-16 w-full">
          {/* Top: Brand */}
          <div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-terracotta flex items-center justify-center text-white font-serif font-bold text-xl leading-none shadow-lg">
                U
              </div>
              <div className="flex flex-col">
                <span className="text-ivory font-serif font-semibold text-xl leading-tight tracking-tight">
                  UrbanLens
                </span>
                <span className="text-sage text-[9px] uppercase tracking-[0.25em] font-medium">
                  Urban Intelligence Atlas
                </span>
              </div>
            </div>
          </div>

          {/* Center: Tagline */}
          <div className="max-w-md">
            <h1 className="font-serif text-4xl xl:text-5xl text-ivory font-bold leading-tight mb-6">
              See the city
              <span className="block text-terracotta-light">differently.</span>
            </h1>
            <p className="text-sage-light text-lg leading-relaxed mb-10">
              Real-time housing market intelligence, neighbourhood analytics, and 
              urban transformation insights — powered by RBI HPI data and geospatial analysis.
            </p>

            {/* Feature pills */}
            <div className="grid grid-cols-2 gap-3">
              {[
                { icon: TrendingUp, label: 'Market Forecasting' },
                { icon: MapPin, label: 'Neighbourhood Atlas' },
                { icon: Building2, label: 'Urban Transformation' },
                { icon: BarChart3, label: 'Affordability Engine' },
              ].map(({ icon: Icon, label }) => (
                <div
                  key={label}
                  className="flex items-center gap-2.5 px-4 py-3 rounded-lg bg-white/[0.06] border border-white/[0.08] backdrop-blur-sm"
                >
                  <Icon className="w-4 h-4 text-terracotta-light shrink-0" />
                  <span className="text-ivory/90 text-sm font-medium">{label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom: Academic credit */}
          <div className="text-sage/60 text-xs leading-relaxed">
            <p>B.Tech CSE Capstone Project · Medicaps University, Indore</p>
            <p className="mt-1">Academic demonstration — not for commercial use</p>
          </div>
        </div>
      </div>

      {/* ─── Right Panel: Login Form ─── */}
      <div className="flex-1 flex items-center justify-center bg-paper px-6 py-12 sm:px-12">
        <div className="w-full max-w-md">
          {/* Mobile brand (hidden on desktop) */}
          <div className="lg:hidden flex items-center gap-3 mb-10">
            <div className="w-9 h-9 rounded-lg bg-terracotta flex items-center justify-center text-white font-serif font-bold text-lg leading-none">
              U
            </div>
            <div className="flex flex-col">
              <span className="text-forest font-serif font-semibold text-lg leading-tight">
                UrbanLens
              </span>
              <span className="text-sage text-[9px] uppercase tracking-[0.2em] font-medium">
                Urban Intelligence Atlas
              </span>
            </div>
          </div>

          {/* Welcome heading */}
          <div className="mb-8">
            <h2 className="font-serif text-3xl font-bold text-forest mb-2">
              Welcome back
            </h2>
            <p className="text-sage text-sm leading-relaxed">
              Sign in to access the Urban Intelligence Atlas dashboard
            </p>
          </div>

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email */}
            <div>
              <label htmlFor="email" className="block text-xs font-semibold uppercase tracking-wider text-charcoal/70 mb-2">
                Email Address
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => { setEmail(e.target.value); setError(''); }}
                placeholder="you@urbanlens.com"
                required
                autoComplete="email"
                className="w-full px-4 py-3 text-sm bg-ivory border border-stone rounded-lg
                  text-charcoal placeholder:text-sage/60
                  focus:outline-none focus:ring-2 focus:ring-terracotta/30 focus:border-terracotta
                  transition-all duration-200"
              />
            </div>

            {/* Password */}
            <div>
              <label htmlFor="password" className="block text-xs font-semibold uppercase tracking-wider text-charcoal/70 mb-2">
                Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => { setPassword(e.target.value); setError(''); }}
                  placeholder="Enter your password"
                  required
                  autoComplete="current-password"
                  className="w-full px-4 py-3 pr-11 text-sm bg-ivory border border-stone rounded-lg
                    text-charcoal placeholder:text-sage/60
                    focus:outline-none focus:ring-2 focus:ring-terracotta/30 focus:border-terracotta
                    transition-all duration-200"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-sage hover:text-forest transition-colors"
                  tabIndex={-1}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Remember me & Forgot */}
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  className="w-4 h-4 rounded border-stone text-terracotta
                    focus:ring-terracotta/30 focus:ring-2 accent-terracotta"
                />
                <span className="text-sm text-charcoal/70">Remember me</span>
              </label>
              <button
                type="button"
                className="text-sm text-terracotta hover:text-terracotta-light transition-colors font-medium"
                onClick={() => setError('Password reset is not available in demo mode.')}
              >
                Forgot password?
              </button>
            </div>

            {/* Error message */}
            {error && (
              <div className="px-4 py-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm animate-fade-in">
                {error}
              </div>
            )}

            {/* Sign in button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3.5 px-6 bg-terracotta hover:bg-terracotta-light text-white font-semibold text-sm
                rounded-lg shadow-md shadow-terracotta/20
                transition-all duration-200
                disabled:opacity-70 disabled:cursor-not-allowed
                focus:outline-none focus:ring-2 focus:ring-terracotta/40 focus:ring-offset-2 focus:ring-offset-paper
                active:scale-[0.98]"
            >
              {isLoading ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  Signing in…
                </span>
              ) : (
                'Sign In'
              )}
            </button>
          </form>

          {/* Divider */}
          <div className="relative my-8">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-stone" />
            </div>
            <div className="relative flex justify-center">
              <span className="px-3 bg-paper text-sage text-xs font-medium uppercase tracking-wider">
                Demo Access
              </span>
            </div>
          </div>

          {/* Quick demo login */}
          <button
            type="button"
            onClick={fillDemo}
            className="w-full py-3 px-6 bg-forest/5 hover:bg-forest/10 text-forest font-medium text-sm
              rounded-lg border border-forest/15
              transition-all duration-200
              focus:outline-none focus:ring-2 focus:ring-forest/20"
          >
            <span className="flex items-center justify-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              Fill Demo Credentials
            </span>
          </button>

          <p className="mt-4 text-center text-xs text-sage leading-relaxed">
            Use <span className="font-mono text-charcoal/70 bg-ivory px-1.5 py-0.5 rounded">demo@urbanlens.com</span> / <span className="font-mono text-charcoal/70 bg-ivory px-1.5 py-0.5 rounded">demo123</span>
          </p>

          {/* Footer */}
          <p className="mt-10 text-center text-[11px] text-sage/60">
            UrbanLens © {new Date().getFullYear()} · Academic Demonstration Project
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
