import React from 'react';
import { useApp } from '../context/AppContext';
import { Link } from 'react-router-dom';
import { BarChart, Bar, XAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { Users, DollarSign, BookOpen, Plus, Activity, TrendingUp } from 'lucide-react';

export const CreatorDashboard: React.FC = () => {
  const { user, isLoading } = useApp();

  const chartData = [
    { name: 'Mon', earnings: 120 },
    { name: 'Tue', earnings: 85 },
    { name: 'Wed', earnings: 150 },
    { name: 'Thu', earnings: 200 },
    { name: 'Fri', earnings: 180 },
    { name: 'Sat', earnings: 250 },
    { name: 'Sun', earnings: 310 },
  ];

  if (isLoading || !user) return <div className="min-h-screen bg-[#020617] flex items-center justify-center text-ada-400"><Activity className="animate-spin mr-2" /> Loading Creator Data...</div>;

  return (
    <div className="min-h-screen bg-[#020617] pt-8 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
                <h1 className="text-3xl font-bold text-white">Creator Dashboard</h1>
                <p className="text-slate-400 mt-1">Welcome back, Professor {user.username}.</p>
            </div>
            <Link to="/creator/course/new" className="bg-purple-600 hover:bg-purple-500 text-white px-5 py-2.5 rounded-xl flex items-center justify-center font-bold transition-all shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40 hover:-translate-y-0.5">
                <Plus className="w-4 h-4 mr-2" /> Create New Course
            </Link>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <StatCard 
             title="Total Revenue" 
             value={`${user.adaBalance.toLocaleString()} ₳`} 
             subtext="+450 ₳ this month"
             icon={<DollarSign className="text-green-400 w-6 h-6" />}
             trend="up"
          />
          <StatCard 
             title="Active Students" 
             value="1,248" 
             subtext="+12% vs last week"
             icon={<Users className="text-blue-400 w-6 h-6" />}
             trend="up"
          />
          <StatCard 
             title="Courses Published" 
             value={(user.createdCourseIds?.length || 0).toString()} 
             subtext="Avg rating 4.8/5.0"
             icon={<BookOpen className="text-purple-400 w-6 h-6" />}
             trend="neutral"
          />
        </div>

        {/* Revenue Chart */}
        <div className="glass-panel p-8 rounded-3xl border border-slate-800">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-lg font-bold text-white">Revenue Overview</h3>
            <select className="bg-slate-900 border border-slate-700 text-slate-300 text-sm rounded-lg px-3 py-1 outline-none">
                <option>Last 7 Days</option>
                <option>Last Month</option>
            </select>
          </div>
          
          <div className="h-[300px] w-full">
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
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', color: '#fff', borderRadius: '8px' }}
                  cursor={{fill: 'rgba(255,255,255,0.03)'}}
                />
                <Bar dataKey="earnings" radius={[6, 6, 0, 0]}>
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={index === chartData.length - 1 ? '#9333ea' : '#334155'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
        
        {/* Empty State if no courses */}
        {(!user.createdCourseIds || user.createdCourseIds.length === 0) && (
            <div className="border border-dashed border-slate-700 rounded-3xl p-12 text-center bg-slate-900/50">
                <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-500">
                    <BookOpen className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Start your teaching journey</h3>
                <p className="text-slate-400 mb-6 max-w-md mx-auto">You haven't published any courses yet. Create your first course to start earning rewards.</p>
                <Link to="/creator/course/new" className="text-purple-400 font-bold hover:text-purple-300 flex items-center justify-center">
                    Create Course <TrendingUp className="ml-2 w-4 h-4" />
                </Link>
            </div>
        )}

      </div>
    </div>
  );
};

const StatCard = ({ title, value, subtext, icon, trend }: any) => (
    <div className="glass-panel p-6 rounded-2xl border border-slate-800 relative overflow-hidden group hover:border-slate-700 transition-colors">
        <div className="flex justify-between items-start mb-4">
            <div>
                <p className="text-slate-400 text-sm font-medium mb-1">{title}</p>
                <h3 className="text-3xl font-bold text-white">{value}</h3>
            </div>
            <div className="p-3 bg-slate-800/50 rounded-xl group-hover:scale-110 transition-transform">
                {icon}
            </div>
        </div>
        <div className="flex items-center text-sm">
            {trend === 'up' && <TrendingUp className="w-4 h-4 text-green-400 mr-1" />}
            <span className={trend === 'up' ? 'text-green-400' : 'text-slate-500'}>{subtext}</span>
        </div>
    </div>
);