import React, { useEffect, useState } from 'react';
import { api } from '../services/api';
import { LeaderboardEntry } from '../types';
import { Trophy, Medal, Crown } from 'lucide-react';

export const Leaderboard: React.FC = () => {
  const [entries, setEntries] = useState<LeaderboardEntry[]>([]);

  useEffect(() => {
    api.user.getLeaderboard().then(setEntries);
  }, []);

  const getRankIcon = (rank: number) => {
    if (rank === 1) return <Crown className="w-6 h-6 text-yellow-400" />;
    if (rank === 2) return <Medal className="w-6 h-6 text-gray-300" />;
    if (rank === 3) return <Medal className="w-6 h-6 text-amber-700" />;
    return <span className="text-gray-500 font-bold w-6 text-center">{rank}</span>;
  };

  return (
    <div className="min-h-screen bg-[#0f172a] py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-3xl font-bold text-white mb-4">Global Leaderboard</h1>
          <p className="text-gray-400">Top earners and learners this season.</p>
        </div>

        <div className="bg-slate-800/50 border border-slate-700 rounded-2xl overflow-hidden">
          {/* Table Header */}
          <div className="grid grid-cols-12 gap-4 p-4 bg-slate-800 border-b border-slate-700 text-sm font-medium text-gray-400 uppercase tracking-wider">
            <div className="col-span-2 text-center">Rank</div>
            <div className="col-span-5">User</div>
            <div className="col-span-3 text-right">XP</div>
            <div className="col-span-2 text-center">Badges</div>
          </div>

          {/* Table Body */}
          <div className="divide-y divide-slate-700">
             {entries.map((entry) => (
               <div key={entry.rank} className="grid grid-cols-12 gap-4 p-4 items-center hover:bg-slate-800/80 transition-colors">
                 <div className="col-span-2 flex justify-center">
                   <div className={`w-10 h-10 rounded-full flex items-center justify-center ${entry.rank <= 3 ? 'bg-slate-700' : ''}`}>
                     {getRankIcon(entry.rank)}
                   </div>
                 </div>
                 <div className="col-span-5 flex items-center space-x-3">
                   <div className="w-10 h-10 rounded-full bg-gradient-to-br from-ada-500 to-blue-600 flex items-center justify-center text-white font-bold">
                     {entry.username[0]}
                   </div>
                   <span className={`font-medium ${entry.rank === 1 ? 'text-yellow-400' : 'text-white'}`}>{entry.username}</span>
                 </div>
                 <div className="col-span-3 text-right text-gray-300 font-mono">
                   {entry.xp.toLocaleString()}
                 </div>
                 <div className="col-span-2 flex justify-center space-x-1 items-center">
                   <Trophy className="w-4 h-4 text-ada-400" />
                   <span className="text-white">{entry.badgesCount}</span>
                 </div>
               </div>
             ))}
          </div>
        </div>
      </div>
    </div>
  );
};