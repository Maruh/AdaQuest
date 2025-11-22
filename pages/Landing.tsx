import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle, Cpu, Coins, Trophy, ArrowRight, BookOpen, Shield, Zap } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const Landing: React.FC = () => {
  const { user } = useApp();

  return (
    <div className="min-h-screen bg-[#020617]">
      {/* Hero Section */}
      <div className="relative overflow-hidden pt-24 pb-32 lg:pt-40 lg:pb-48">
        
        {/* Background Elements */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-ada-500/20 rounded-full blur-[120px] pointer-events-none animate-pulse-slow"></div>
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-purple-500/10 rounded-full blur-[100px] pointer-events-none"></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center z-10">
          
          <div className="inline-flex items-center space-x-2 bg-slate-900/80 border border-slate-700/50 rounded-full pl-2 pr-4 py-1 mb-8 backdrop-blur-md animate-fade-in hover:border-ada-500/30 transition-colors cursor-default shadow-lg shadow-black/20">
            <span className="flex h-2 w-2 relative">
               <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-ada-400 opacity-75"></span>
               <span className="relative inline-flex rounded-full h-2 w-2 bg-ada-500"></span>
            </span>
            <span className="text-sm text-slate-300 font-medium tracking-wide">New: Smart Contracts 101</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tight text-white mb-8 leading-tight animate-fade-in-up drop-shadow-2xl">
            Learn Tech. <br/>
            <span className="text-gradient">Earn Crypto.</span>
          </h1>
          
          <p className="mt-4 max-w-2xl text-xl text-slate-400 mb-12 animate-fade-in-up leading-relaxed font-light" style={{animationDelay: '0.1s'}}>
            The gamified platform where every lesson is a mission. Master Blockchain, AI, and Security to earn real ADA and verifiable NFT badges.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-5 animate-fade-in-up" style={{animationDelay: '0.2s'}}>
            {user ? (
                 <Link to={user.role === 'Creator' ? "/creator/dashboard" : "/dashboard"} className="group relative px-10 py-4 bg-white text-slate-900 rounded-2xl font-bold text-lg transition-all shadow-xl hover:scale-105 hover:shadow-2xl overflow-hidden">
                  <span className="relative z-10 flex items-center">Go to Dashboard <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform"/></span>
                </Link>
            ) : (
                <>
                    <Link to="/auth" className="group relative px-10 py-4 bg-ada-600 hover:bg-ada-500 text-white rounded-2xl font-bold text-lg transition-all shadow-lg shadow-ada-500/25 hover:scale-105 hover:shadow-ada-500/40 overflow-hidden">
                        <span className="relative z-10 flex items-center">Start Learning Free</span>
                        <div className="absolute inset-0 bg-gradient-to-r from-ada-500 to-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </Link>
                    <Link to="/auth" className="px-10 py-4 bg-slate-900/50 hover:bg-slate-800/80 text-white border border-slate-700 hover:border-slate-500 rounded-2xl font-bold text-lg transition-all hover:scale-105 backdrop-blur-sm">
                        Educator Login
                    </Link>
                </>
            )}
          </div>

          {/* Stats */}
          <div className="mt-20 grid grid-cols-2 gap-8 md:grid-cols-4 animate-fade-in border-t border-slate-800/50 pt-10 w-full max-w-5xl">
             <StatItem label="Active Learners" value="12K+" delay="0.3s" />
             <StatItem label="ADA Paid Out" value="450K" delay="0.4s" />
             <StatItem label="Courses" value="85+" delay="0.5s" />
             <StatItem label="Completion Rate" value="94%" delay="0.6s" />
          </div>
        </div>
      </div>

      {/* Features Grid */}
      <div className="py-32 bg-slate-900/30 border-y border-slate-800/50 relative">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.03]"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-20">
             <h2 className="text-4xl font-bold text-white mb-6">Why AdaQuest?</h2>
             <p className="text-slate-400 text-lg max-w-2xl mx-auto">Built on the scientific principles of Cardano and modern pedagogy to ensure you retain what you learn.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <FeatureCard 
              icon={<Cpu className="w-8 h-8 text-purple-400" />}
              color="bg-purple-500/10"
              title="Interactive Labs"
              desc="Hands-on coding environments and quizzes for Web3, AI, and Cyber Security. Learn by doing, not just watching."
            />
            <FeatureCard 
              icon={<Coins className="w-8 h-8 text-ada-400" />}
              color="bg-ada-500/10"
              title="Learn-to-Earn"
              desc="Instant micro-payments in ADA sent directly to your wallet upon lesson completion. Your time is valuable."
            />
            <FeatureCard 
              icon={<Trophy className="w-8 h-8 text-yellow-400" />}
              color="bg-yellow-500/10"
              title="Verifiable Resume"
              desc="Earn on-chain NFT badges that serve as immutable proof of skill for future employers and partners."
            />
          </div>
        </div>
      </div>

      {/* Creator CTA */}
      <div className="py-32 relative overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
             <div className="relative bg-gradient-to-br from-slate-800 to-[#0a0f1e] border border-slate-700 rounded-[3rem] p-10 md:p-20 overflow-hidden group shadow-2xl">
                 
                 {/* Decorative glow */}
                 <div className="absolute -right-40 -top-40 w-[600px] h-[600px] bg-purple-600/10 rounded-full blur-[120px] group-hover:bg-purple-600/20 transition-colors duration-700"></div>
                 
                 <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-16">
                     <div className="md:w-1/2 text-left">
                         <div className="inline-flex items-center space-x-2 bg-purple-900/30 text-purple-300 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-8 border border-purple-500/30">
                            For Educators
                         </div>
                         <h2 className="text-5xl font-bold text-white mb-6 leading-tight">Teach what you know. <br/><span className="text-purple-400">Earn royalties.</span></h2>
                         <p className="text-slate-400 mb-10 text-lg leading-relaxed">
                             Create courses on AdaQuest and earn 70% of the revenue. Use our built-in AI tools to generate quizzes, summaries, and lesson plans in seconds.
                         </p>
                         <Link to="/auth" className="inline-flex items-center px-8 py-4 bg-white text-slate-900 rounded-2xl font-bold text-lg hover:bg-slate-100 transition-colors shadow-lg hover:scale-105">
                             Become a Creator <ArrowRight className="ml-2 w-5 h-5" />
                         </Link>
                     </div>
                     <div className="md:w-1/2 flex justify-center relative">
                         <div className="absolute inset-0 bg-gradient-to-tr from-purple-500 to-pink-500 rounded-3xl blur-3xl opacity-20 animate-float"></div>
                         <div className="relative w-full max-w-sm bg-slate-900 rounded-3xl border border-slate-700 p-8 shadow-2xl rotate-3 group-hover:rotate-0 transition-transform duration-700">
                            <div className="flex items-center space-x-4 mb-6 border-b border-slate-800 pb-6">
                                <div className="w-12 h-12 rounded-full bg-purple-500/20 flex items-center justify-center">
                                    <Zap className="w-6 h-6 text-purple-400" />
                                </div>
                                <div>
                                    <div className="text-white font-bold text-lg">Course Revenue</div>
                                    <div className="text-slate-400 text-sm">Last 30 Days</div>
                                </div>
                                <div className="ml-auto text-green-400 font-bold">+24%</div>
                            </div>
                            <div className="space-y-4">
                                <div className="h-3 bg-slate-800 rounded-full w-3/4"></div>
                                <div className="h-3 bg-slate-800 rounded-full w-full"></div>
                                <div className="h-3 bg-slate-800 rounded-full w-5/6"></div>
                            </div>
                            <div className="mt-8 pt-6 border-t border-slate-800 flex justify-between items-end">
                                <div>
                                    <div className="text-slate-400 text-xs uppercase tracking-wider">Total Earned</div>
                                    <div className="text-3xl font-bold text-white">4,250 ₳</div>
                                </div>
                                <div className="h-10 w-10 rounded-full bg-white text-slate-900 flex items-center justify-center font-bold">
                                    <ArrowRight className="w-5 h-5 -rotate-45" />
                                </div>
                            </div>
                         </div>
                     </div>
                 </div>
             </div>
        </div>
      </div>
    </div>
  );
};

const StatItem = ({ label, value, delay }: { label: string, value: string, delay: string }) => (
    <div className="flex flex-col animate-fade-in-up group cursor-default" style={{animationDelay: delay}}>
        <span className="text-4xl md:text-5xl font-bold text-white mb-2 group-hover:text-ada-300 transition-colors">{value}</span>
        <span className="text-xs text-slate-500 font-bold uppercase tracking-widest">{label}</span>
    </div>
);

const FeatureCard = ({ icon, color, title, desc }: { icon: React.ReactNode, color: string, title: string, desc: string }) => (
  <div className="glass-panel p-10 rounded-[2rem] hover:bg-slate-800/80 transition-all duration-300 hover:-translate-y-2 group border border-slate-800 hover:border-slate-700">
    <div className={`w-16 h-16 ${color} rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-300 shadow-inner`}>
      {icon}
    </div>
    <h3 className="text-2xl font-bold text-white mb-4">{title}</h3>
    <p className="text-slate-400 leading-relaxed text-base">{desc}</p>
  </div>
);