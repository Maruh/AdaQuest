import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { UserRole } from '../types';
import { Zap, User, BookOpen, Loader2, ArrowRight, Check, AlertCircle } from 'lucide-react';

export const Auth: React.FC = () => {
  const navigate = useNavigate();
  const { login, register, isLoading } = useApp();
  const [isLogin, setIsLogin] = useState(true);
  const [role, setRole] = useState<UserRole>('Student');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);

  const validateForm = () => {
    if (!email) {
        setError('Email is required');
        return false;
    }
    if (!/\S+@\S+\.\S+/.test(email)) {
        setError('Please enter a valid email address');
        return false;
    }
    if (!password) {
        setError('Password is required');
        return false;
    }
    if (!isLogin && password.length < 6) {
        setError('Password must be at least 6 characters');
        return false;
    }
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!validateForm()) return;

    try {
      if (isLogin) {
        await login(email, role);
      } else {
        await register(email, role);
      }
      
      if (role === 'Creator') {
        navigate('/creator/dashboard');
      } else {
        navigate('/dashboard');
      }
    } catch (error) {
      setError("Authentication failed. Please check your credentials.");
      console.error("Auth error", error);
    }
  };

  const toggleMode = () => {
      setIsLogin(!isLogin);
      setError(null);
      setPassword('');
  };

  return (
    <div className="min-h-screen bg-[#020617] relative overflow-hidden flex items-center justify-center px-4 py-12">
      
      {/* Background Effects */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute -top-[20%] -left-[10%] w-[70%] h-[70%] bg-ada-600/10 rounded-full blur-3xl"></div>
        <div className="absolute top-[40%] -right-[10%] w-[60%] h-[60%] bg-purple-600/10 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-5xl w-full grid grid-cols-1 lg:grid-cols-2 gap-0 rounded-3xl overflow-hidden shadow-2xl border border-slate-800 z-10">
        
        {/* Left: Info Panel */}
        <div className={`hidden lg:flex flex-col justify-between p-12 text-white transition-all duration-500 ${role === 'Creator' ? 'bg-gradient-to-br from-purple-900/80 to-slate-900' : 'bg-gradient-to-br from-ada-900/80 to-slate-900'}`}>
          <div>
            <div className="flex items-center space-x-2 mb-8">
               <div className="w-10 h-10 bg-gradient-to-br from-white to-slate-300 rounded-lg flex items-center justify-center shadow-lg">
                 <Zap className="w-6 h-6 text-slate-900" fill="currentColor" />
               </div>
               <span className="text-2xl font-bold">AdaQuest</span>
            </div>
            
            <h2 className="text-4xl font-bold mb-6 leading-tight">
              {role === 'Creator' ? 'Empower the next generation.' : 'Master the skills of tomorrow.'}
            </h2>
            <p className="text-lg text-slate-300 mb-8">
              {role === 'Creator' 
                ? 'Create interactive courses, quizzes, and challenges. Earn rewards directly to your Cardano wallet as students learn.'
                : 'Join thousands of learners earning crypto while mastering Blockchain, AI, and Cyber Security.'}
            </p>
            
            <div className="space-y-4">
              {[
                role === 'Creator' ? '70% Revenue Share' : 'Earn ADA for every lesson',
                role === 'Creator' ? 'Detailed Analytics' : 'Verifiable NFT Badges',
                role === 'Creator' ? 'AI-assisted Course Building' : 'AI Personal Tutor'
              ].map((feat, i) => (
                <div key={i} className="flex items-center space-x-3">
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center ${role === 'Creator' ? 'bg-purple-500/20 text-purple-300' : 'bg-ada-500/20 text-ada-300'}`}>
                    <Check className="w-4 h-4" />
                  </div>
                  <span className="text-slate-200">{feat}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="text-sm text-slate-400">
            © 2025 AdaQuest. Built on Cardano.
          </div>
        </div>

        {/* Right: Form Panel */}
        <div className="bg-slate-900 p-8 sm:p-12 flex flex-col justify-center relative">
          <div className="mb-8 text-center lg:text-left">
             <h3 className="text-3xl font-bold text-white mb-2">
               {isLogin ? 'Welcome Back' : 'Create Account'}
             </h3>
             <p className="text-gray-400">
               {isLogin ? 'Enter your credentials to access your dashboard.' : 'Get started for free in seconds.'}
             </p>
          </div>

          {/* Role Toggle */}
          <div className="bg-slate-950 p-1 rounded-xl flex mb-8 relative">
             <div 
                className={`absolute top-1 bottom-1 w-[calc(50%-4px)] rounded-lg shadow-sm transition-all duration-300 ease-in-out ${
                  role === 'Student' ? 'left-1 bg-slate-800' : 'left-[calc(50%+2px)] bg-slate-800'
                }`} 
             />
             <button 
               type="button"
               onClick={() => setRole('Student')}
               className={`relative z-10 flex-1 py-2.5 text-sm font-bold flex items-center justify-center rounded-lg transition-colors ${role === 'Student' ? 'text-white' : 'text-gray-500 hover:text-gray-300'}`}
             >
                <User className="w-4 h-4 mr-2" /> Student
             </button>
             <button 
               type="button"
               onClick={() => setRole('Creator')}
               className={`relative z-10 flex-1 py-2.5 text-sm font-bold flex items-center justify-center rounded-lg transition-colors ${role === 'Creator' ? 'text-white' : 'text-gray-500 hover:text-gray-300'}`}
             >
                <BookOpen className="w-4 h-4 mr-2" /> Educator
             </button>
          </div>

          {error && (
              <div className="mb-6 bg-red-500/10 border border-red-500/20 rounded-xl p-4 flex items-center text-red-400 text-sm animate-fade-in">
                  <AlertCircle className="w-4 h-4 mr-2 flex-shrink-0" />
                  {error}
              </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 outline-none transition-all placeholder:text-slate-600"
                style={{ '--tw-ring-color': role === 'Creator' ? '#9333ea' : '#3096a4' } as React.CSSProperties}
                placeholder="name@example.com"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 outline-none transition-all placeholder:text-slate-600"
                style={{ '--tw-ring-color': role === 'Creator' ? '#9333ea' : '#3096a4' } as React.CSSProperties}
                placeholder="••••••••"
              />
              {!isLogin && <p className="text-xs text-slate-500 mt-1">Must be at least 6 characters.</p>}
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className={`w-full py-3.5 rounded-xl text-white font-bold text-sm shadow-lg transition-all hover:scale-[1.02] disabled:opacity-70 disabled:hover:scale-100 flex items-center justify-center ${
                 role === 'Creator' 
                 ? 'bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 shadow-purple-500/25'
                 : 'bg-gradient-to-r from-ada-500 to-cyan-600 hover:from-ada-400 hover:to-cyan-500 shadow-ada-500/25'
              }`}
            >
               {isLoading ? <Loader2 className="animate-spin w-5 h-5" /> : (isLogin ? 'Sign In' : 'Get Started')}
               {!isLoading && <ArrowRight className="ml-2 w-4 h-4" />}
            </button>
          </form>

          <div className="mt-8 text-center">
            <p className="text-slate-400 text-sm">
              {isLogin ? "Don't have an account? " : "Already have an account? "}
              <button 
                onClick={toggleMode} 
                className={`font-bold hover:underline ${role === 'Creator' ? 'text-purple-400' : 'text-ada-400'}`}
              >
                {isLogin ? 'Sign up' : 'Log in'}
              </button>
            </p>
          </div>
          
          <div className="mt-6 pt-6 border-t border-slate-800 text-center text-xs text-gray-600">
             Demo Credentials: student@adaquest.io / creator@adaquest.io
          </div>

        </div>
      </div>
    </div>
  );
};