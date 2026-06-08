'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { loginAdmin } from '@/lib/auth';
import { Eye, EyeOff, Loader2, GraduationCap } from 'lucide-react';
import Image from 'next/image';
import { useAuth } from '@/hooks/useAuth';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const { forceRefresh } = useAuth();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await loginAdmin(email, password);
      forceRefresh();
      router.replace('/dashboard');
    } catch (err: unknown) {
      console.error('Login error:', err);
      setError('Invalid credentials. Please verify your admin email and password.');
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen bg-savvy-slate-900 overflow-hidden">
      {/* Left Side - Illustration/Brand */}
      <div className="hidden lg:flex flex-1 relative bg-savvy-blue items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] bg-savvy-yellow rounded-full blur-[120px] opacity-20"></div>
        
        <div className="relative z-10 text-center px-12 animate-slide-up">
          <div className="relative mb-8 flex justify-center">
            <div className="relative h-32 w-32 flex items-center justify-center">
              <Image 
                src="/logo.png" 
                alt="Savvy School" 
                width={160} 
                height={160} 
                className="object-contain mix-blend-multiply brightness-125"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.style.display = 'none';
                }}
              />
            </div>
          </div>
          <h1 className="text-4xl font-extrabold text-white mb-4 tracking-tight">
            Savvy School <span className="text-savvy-yellow">Harram Campus</span>
          </h1>
          <p className="text-indigo-100 text-lg max-w-md mx-auto leading-relaxed">
            Secure Administrator Portal for student management and academic tracking.
          </p>
        </div>
      </div>

      {/* Right Side - Login Form */}
      <div className="flex-1 flex items-center justify-center px-6 sm:px-12 bg-savvy-slate-50 relative">
        <div className="w-full max-w-sm animate-fade-in">
          <div className="lg:hidden flex flex-col items-center mb-8">
            <div className="bg-savvy-blue p-3 rounded-2xl shadow-lg mb-4">
              <GraduationCap className="h-8 w-8 text-savvy-yellow" />
            </div>
            <h2 className="text-xl font-bold text-savvy-slate-900">Savvy School Admin</h2>
          </div>

          <div className="bg-white p-8 sm:p-10 rounded-2xl shadow-xl border border-slate-100">
            <div className="mb-8 text-center sm:text-left">
              <h2 className="text-2xl font-bold text-savvy-slate-900">Welcome Back</h2>
              <p className="text-sm text-savvy-slate-500 mt-1">Enter your credentials to manage the campus.</p>
            </div>

            <form onSubmit={handleLogin} className="space-y-5">
              {error && (
                <div data-cy="login-error" className="bg-rose-50 border border-rose-100 text-rose-600 p-4 rounded-xl text-xs font-medium animate-shake">
                  {error}
                </div>
              )}

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-savvy-slate-500 uppercase tracking-wider ml-1">Email Address</label>
                <input
                  data-cy="login-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900 placeholder:text-slate-400 focus:bg-white text-sm"
                  placeholder="admin@savvyschool.com"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-savvy-slate-500 uppercase tracking-wider ml-1">Password</label>
                <div className="relative">
                  <input
                    data-cy="login-password"
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 pr-12 text-slate-900 placeholder:text-slate-400 focus:bg-white text-sm"
                    placeholder="••••••••"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-savvy-blue transition-colors"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              <button
                data-cy="login-submit"
                type="submit"
                disabled={loading}
                className="w-full flex items-center justify-center gap-5 rounded-xl bg-savvy-blue px-10 py-4 text-white font-bold hover:bg-savvy-blue-dark shadow-lg shadow-blue-900/10 active:scale-[0.98] transition-all disabled:opacity-50 disabled:cursor-not-allowed group mt-2"
              >
                {loading ? (
                  <Loader2 className="h-10 w-10 animate-spin" />
                ) : (
                  <>
                    <span className="text-sm">Sign In to Portal</span>
                    <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path></svg>
                  </>
                )}
              </button>
            </form>
          </div>

          <p className="text-center mt-6 text-savvy-slate-400 text-[10px] font-medium uppercase tracking-widest">
            &copy; {new Date().getFullYear()} Savvy School Harram Campus
          </p>
        </div>
      </div>
    </div>
  );
}
