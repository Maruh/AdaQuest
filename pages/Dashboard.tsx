import React, { useEffect, useState } from 'react';
import { useApp } from '../context/AppContext';
import { api } from '../services/api';
import { Link, useNavigate } from 'react-router-dom';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { Award, Zap, Activity, Wallet, ArrowRight, PlayCircle, Trophy, Star } from 'lucide-react';
import { Course } from '../types';

export const Dashboard: React.FC = () => {
  const { user, isLoading } = useApp();
  const navigate = useNavigate();
  const [resumeData, setResumeData] = useState<{ course: Course, nextLessonIndex: number, progress: number } | null>(null);

  useEffect(() => {
    if (user) {
        api.user.getResumeCourse(user).then(data => {
            setResumeData(data);
        });
    }
  }, [user]);

  // Mock chart data
  const chartData = [
    { name: 'Mon', xp: 400 },
    { name: 'Tue', xp: 300 },
    { name: 'Wed', xp: 600 },
    { name: 'Thu', xp: 200 },
    { name: 'Fri', xp: 500 },
    { name: 'Sat', xp: 800 },
    { name: 'Sun', xp: user?.xp ? user.xp % 1000 : 100 }, // Dynamic-ish
  ];

  if (isLoading || !user) return <div className="min-h-screen bg-[#020617] flex items-center justify-center text-ada-400"><Activity className="animate-spin mr-2" /> Loading User Data...</div>;

  return (
    <div className="min-h-screen bg-[#020617] pt-8 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        <div className="flex items-center justify-between">
             <div>
                 <h1 className="text-3xl font-bold text-white">Dashboard</h1>
                 <p className="text-slate-400">Welcome back, {user.username}</p>
             </div>
             <div className="flex items-center bg-slate-800/50 rounded-full px-4 py-1 border border-slate-700/50">
                 <span className="w-2 h-2 rounded-full bg-green-500 mr-2 animate-pulse"></span>
                 <span className="text-xs text-slate-300 font-medium">Network Status: Online</span>
             </div>
        </div>
        
        {/* Header Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* XP Card */}
          <div className="bg-gradient-to-br from-slate-800 to-slate-900 p-6 rounded-3xl border border-slate-700/50 relative overflow-hidden group hover:border-ada-500/30 transition-all duration-300 shadow-lg">
            <div className="absolute right-4 top-4 opacity-5 group-hover:opacity-10 transition-opacity">
              <Zap size={80} />
            </div>
            <div className="flex items-center space-x-3 mb-4">
                <div className="p-2.5 bg-ada-500/10 rounded-xl text-ada-400">
                    <Zap size={20} fill="currentColor" />
                </div>
                <span className="text-slate-400 text-sm font-medium">Total Experience</span>
            </div>
            <div className="text-4xl font-bold text-white mb-1">{user.xp.toLocaleString()}</div>
            <div className="flex justify-between items-end">
                <div className="text-sm text-slate-500 font-medium">Level {user.level}</div>
                <div className="text-xs font-bold text-ada-400 bg-ada-500/10 px-2 py-1 rounded">Top 5%</div>
            </div>
            <div className="w-full bg-slate-700/50 h-1.5 rounded-full mt-4 overflow-hidden">
              <div className="bg-gradient-to-r from-ada-500 to-cyan-400 h-full rounded-full" style={{ width: '65%' }}></div>
            </div>
          </div>

          {/* Wallet Card */}
          <div className="bg-gradient-to-br from-slate-800 to-slate-900 p-6 rounded-3xl border border-slate-700/50 relative overflow-hidden group hover:border-green-500/30 transition-all duration-300 shadow-lg">
            <div className="absolute right-4 top-4 opacity-5 group-hover:opacity-10 transition-opacity">
              <Wallet size={80} />
            </div>
            <div className="flex items-center space-x-3 mb-4">
                <div className="p-2.5 bg-green-500/10 rounded-xl text-green-400">
                    <Wallet size={20} />
                </div>
                <span className="text-slate-400 text-sm font-medium">Wallet Balance</span>
            </div>
            <div className="text-4xl font-bold text-white mb-1">{user.adaBalance.toFixed(2)} <span className="text-xl text-slate-500">₳</span></div>
            <div className="mt-2 text-green-400 text-sm font-medium flex items-center">
              +12.5 earned this week
            </div>
          </div>

          {/* Badges Card */}
          <div className="bg-gradient-to-br from-slate-800 to-slate-900 p-6 rounded-3xl border border-slate-700/50 relative overflow-hidden group hover:border-yellow-500/30 transition-all duration-300 shadow-lg">
             <div className="absolute right-4 top-4 opacity-5 group-hover:opacity-10 transition-opacity">
              <Award size={80} />
            </div>
            <div className="flex items-center space-x-3 mb-4">
                <div className="p-2.5 bg-yellow-500/10 rounded-xl text-yellow-400">
                    <Trophy size={20} fill="currentColor" />
                </div>
                <span className="text-slate-400 text-sm font-medium">Achievements</span>
            </div>
            <div className="text-4xl font-bold text-white mb-4">{user.badges.length}</div>
            <div className="flex -space-x-3">
              {user.badges.map((b, i) => (
                <div key={i} className="w-10 h-10 rounded-full bg-slate-800 border-2 border-slate-700 flex items-center justify-center text-sm shadow-lg z-10 hover:scale-110 hover:z-20 transition-transform cursor-help" title={b}>
                  🏆
                </div>
              ))}
              <div className="w-10 h-10 rounded-full bg-slate-700 border-2 border-slate-600 flex items-center justify-center text-xs text-gray-400 font-bold z-0">
                +2
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left: Activity Chart */}
            <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-xl">
              <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-bold text-white">Activity History</h3>
                  <div className="flex space-x-2">
                      <button className="px-3 py-1 rounded-lg bg-slate-800 text-xs text-slate-300 hover:text-white transition-colors">Weekly</button>
                      <button className="px-3 py-1 rounded-lg bg-transparent text-xs text-slate-500 hover:text-slate-300 transition-colors">Monthly</button>
                  </div>
              </div>
              <div className="h-[250px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData}>
                    <XAxis 
                      dataKey="name" 
                      stroke="#64748b" 
                      tick={{fill: '#64748b', fontSize: 12}} 
                      axisLine={false}
                      tickLine={false}
                      dy={10}
                    />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#fff', borderRadius: '12px', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.5)' }}
                      cursor={{fill: 'rgba(255,255,255,0.05)', radius: 4}}
                    />
                    <Bar dataKey="xp" radius={[6, 6, 6, 6]} barSize={40}>
                      {chartData.map((entry, index) => (
                        <Cell 
                            key={`cell-${index}`} 
                            fill={index === chartData.length - 1 ? 'url(#colorXP)' : '#334155'} 
                            className="transition-all duration-300 hover:opacity-80"
                        />
                      ))}
                    </Bar>
                    <defs>
                        <linearGradient id="colorXP" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#3096a4" stopOpacity={1}/>
                            <stop offset="100%" stopColor="#236370" stopOpacity={1}/>
                        </linearGradient>
                    </defs>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Right: Continue Learning */}
            <div className="lg:col-span-1 flex flex-col">
                <h3 className="text-lg font-bold text-white mb-4">Continue Learning</h3>
                
                {resumeData ? (
                    <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-3xl p-1 border border-slate-700/50 flex-1 flex flex-col group hover:border-ada-500/30 transition-all shadow-xl">
                        <div className="bg-slate-950/50 rounded-[20px] overflow-hidden relative h-32 shrink-0">
                             <img src={resumeData.course.thumbnailUrl} className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700" alt="" />
                             <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent"></div>
                             <div className="absolute bottom-3 left-4">
                                 <span className="text-xs font-bold bg-ada-600 text-white px-2 py-0.5 rounded shadow-sm mb-1 inline-block">{resumeData.course.category}</span>
                                 <h4 className="text-white font-bold text-lg truncate w-64">{resumeData.course.title}</h4>
                             </div>
                        </div>
                        
                        <div className="p-5 flex flex-col flex-1">
                           <div className="flex justify-between text-xs text-slate-400 mb-2 font-medium">
                               <span>Progress</span>
                               <span>{resumeData.progress}%</span>
                           </div>
                           <div className="w-full bg-slate-800 h-2 rounded-full mb-6">
                               <div className="bg-ada-500 h-2 rounded-full transition-all duration-1000 ease-out" style={{ width: `${resumeData.progress}%` }}></div>
                           </div>
                           
                           <div className="mt-auto">
                               <button 
                                 onClick={() => navigate(`/course/${resumeData.course.id}`)}
                                 className="w-full bg-white text-slate-900 hover:bg-gray-200 py-3 rounded-xl font-bold text-sm transition-all flex items-center justify-center shadow-lg"
                               >
                                   {resumeData.progress === 0 ? 'Start Course' : 'Resume Learning'} <PlayCircle className="ml-2 w-4 h-4" />
                               </button>
                           </div>
                        </div>
                    </div>
                ) : (
                     <div className="bg-slate-900 rounded-3xl p-8 border border-slate-800 flex-1 flex flex-col items-center justify-center text-center shadow-xl">
                         <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center mb-4">
                             <Star className="w-8 h-8 text-yellow-500" fill="currentColor" />
                         </div>
                         <h4 className="text-white font-bold mb-2">All Caught Up!</h4>
                         <p className="text-slate-400 text-sm mb-6">You've completed all your active courses. Time to find a new challenge?</p>
                         <Link to="/courses" className="text-ada-400 hover:text-ada-300 font-bold text-sm">Browse Catalogue &rarr;</Link>
                     </div>
                )}
            </div>
        </div>

      </div>
    </div>
  );
};