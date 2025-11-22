import React from 'react';
import { Link } from 'react-router-dom';
import { Zap, Twitter, Github, Disc, ExternalLink } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#020617] border-t border-slate-800/50 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <Link to="/" className="flex items-center space-x-2 mb-6">
              <div className="w-8 h-8 bg-gradient-to-br from-ada-400 to-ada-600 rounded-lg flex items-center justify-center shadow-lg shadow-ada-500/20">
                <Zap className="w-5 h-5 text-white" fill="currentColor" />
              </div>
              <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
                AdaQuest
              </span>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed max-w-sm mb-6">
              The premier gamified learning platform on Cardano. Master blockchain technology, earn real crypto rewards, and verify your skills on-chain.
            </p>
            <div className="flex space-x-4">
              <SocialIcon icon={<Twitter className="w-4 h-4" />} href="https://twitter.com" />
              <SocialIcon icon={<Github className="w-4 h-4" />} href="https://github.com" />
              <SocialIcon icon={<Disc className="w-4 h-4" />} href="https://discord.com" />
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Platform</h4>
            <ul className="space-y-4 text-sm text-slate-400">
              <li><Link to="/courses" className="hover:text-ada-400 transition-colors">Browse Courses</Link></li>
              <li><Link to="/leaderboard" className="hover:text-ada-400 transition-colors">Leaderboard</Link></li>
              <li><Link to="/creator/dashboard" className="hover:text-ada-400 transition-colors">Creator Studio</Link></li>
              <li><Link to="/" className="hover:text-ada-400 transition-colors">Pricing</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Resources</h4>
            <ul className="space-y-4 text-sm text-slate-400">
              <li>
                <a href="https://docs.cardano.org/" target="_blank" rel="noopener noreferrer" className="hover:text-ada-400 transition-colors flex items-center">
                  Cardano Docs <ExternalLink className="w-3 h-3 ml-1 opacity-50" />
                </a>
              </li>
              <li>
                <a href="https://developers.cardano.org/" target="_blank" rel="noopener noreferrer" className="hover:text-ada-400 transition-colors flex items-center">
                  Developer Portal <ExternalLink className="w-3 h-3 ml-1 opacity-50" />
                </a>
              </li>
              <li>
                <a href="https://discord.gg/cardano" target="_blank" rel="noopener noreferrer" className="hover:text-ada-400 transition-colors flex items-center">
                  Community <ExternalLink className="w-3 h-3 ml-1 opacity-50" />
                </a>
              </li>
              <li>
                <a href="mailto:support@adaquest.io" className="hover:text-ada-400 transition-colors">
                  Help Center
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800/50 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-500 text-xs">
            © 2025 AdaQuest. All rights reserved.
          </p>
          <div className="flex space-x-6 text-xs text-slate-500">
            <a href="#" className="hover:text-slate-300 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-slate-300 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-slate-300 transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

const SocialIcon = ({ icon, href }: { icon: React.ReactNode, href: string }) => (
  <a 
    href={href} 
    target="_blank"
    rel="noopener noreferrer"
    className="w-10 h-10 rounded-full bg-slate-800/50 border border-slate-700 flex items-center justify-center text-slate-400 hover:bg-ada-500 hover:text-white hover:border-ada-500 transition-all duration-300"
  >
    {icon}
  </a>
);